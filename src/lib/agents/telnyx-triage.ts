import crypto from 'node:crypto';
import {
  createDispatchJob,
  getDecryptedVaultValues,
  recordTelnyxEvent,
  stageOutboundApproval,
  type LanguageCode,
  type UrgencyLevel,
} from '@/lib/db/repository';

export interface TriageClassification {
  language: LanguageCode;
  symptomCode: string;
  urgencyLevel: UrgencyLevel;
  indoorTempF: number | null;
  vulnerableOccupants: boolean;
}

export function detectLanguageFromText(text: string): LanguageCode {
  const lower = text.toLowerCase();
  const ptMatches =
    lower.match(/\b(nao|não|ar condicionado|quente|ajuda|vazando|obrigado|ola|olá|gelando|vazamento|meu)\b/g)
      ?.length ?? 0;
  const esMatches =
    lower.match(/\b(hola|aire|frio|frío|calor|agua|goteando|ayuda|no enfria|no enfría|mi|y)\b/g)?.length ?? 0;

  if (ptMatches > esMatches && ptMatches > 0) {
    return 'pt';
  }
  if (esMatches > 0) {
    return 'es';
  }
  return 'en';
}

export function classifySymptomAndUrgency(text: string): TriageClassification {
  const lower = text.toLowerCase();
  const language = detectLanguageFromText(text);

  let symptomCode = 'no_cool';
  if (/(leak|water|overflow|pan|goteando|agua|vazando|vazamento)/.test(lower)) {
    symptomCode = 'water_leak';
  } else if (/(blank|thermostat|screen|termostato|apagado|desligado)/.test(lower)) {
    symptomCode = 'thermostat_blank';
  } else if (/(noise|loud|grinding|bang|ruido|barulho)/.test(lower)) {
    symptomCode = 'unusual_noise';
  } else if (/(tune|maintenance|filter|mantenimiento|revisao|revisão)/.test(lower)) {
    symptomCode = 'maintenance';
  }

  const tempMatch = lower.match(/\b(8[5-9]|9\d|10\d)\s*(f|deg|°)?\b/);
  const indoorTempF = tempMatch ? Number(tempMatch[1]) : null;
  const vulnerableOccupants = /(baby|infant|elderly|senior|pregnant|bebe|bebé|anciano|idoso|crianca|criança)/.test(
    lower
  );
  const emergencyKeywords = /(overflow|flooding|burning|smoke|spark|no cool|85|86|87|88|89|90|urgent|emergency)/.test(
    lower
  );

  let urgencyLevel: UrgencyLevel = 'urgent';
  if (
    symptomCode === 'water_leak' ||
    (indoorTempF !== null && indoorTempF >= 85) ||
    vulnerableOccupants ||
    emergencyKeywords
  ) {
    urgencyLevel = 'emergency';
  } else if (symptomCode === 'maintenance') {
    urgencyLevel = 'maintenance';
  }

  return {
    language,
    symptomCode,
    urgencyLevel,
    indoorTempF,
    vulnerableOccupants,
  };
}

export function buildLocalizedMissedCallSms(lang: LanguageCode): string {
  switch (lang) {
    case 'es':
      return 'Lamentamos no haberle atendido al instante. Necesita reparacion de aire acondicionado o cotizacion en Orlando? Responda con lo que ocurre o envie una foto de su termostato/unidad para ayuda rapida.';
    case 'pt':
      return 'Desculpe nao conseguirmos atender na hora. Precisa de conserto de ar-condicionado ou orcamento em Orlando? Responda contando o problema ou envie uma foto do termostato/unidade para atendimento rapido.';
    case 'en':
    default:
      return 'Sorry we missed you! Need AC repair or a quote in Greater Orlando? Reply with what is going on or text a photo of your thermostat or unit for fast help.';
  }
}

export function buildLocalizedBookingConfirmSms(params: {
  lang: LanguageCode;
  trackingCode: string;
  windowLabel: string;
}): string {
  switch (params.lang) {
    case 'es':
      return `Central Florida Climate Craft: Solicitud confirmada (${params.trackingCode}). Ventana estimada: ${params.windowLabel}. Le avisaremos cuando su tecnico salga en camino.`;
    case 'pt':
      return `Central Florida Climate Craft: Chamado confirmado (${params.trackingCode}). Janela prevista: ${params.windowLabel}. Avisaremos assim que o tecnico sair a caminho.`;
    case 'en':
    default:
      return `Central Florida Climate Craft: Dispatch confirmed (${params.trackingCode}). Window: ${params.windowLabel}. We will notify you as soon as your technician is en route.`;
  }
}

export async function verifyTelnyxSignatureIfConfigured(
  rawBody: string,
  signatureHeader: string | null,
  timestampHeader: string | null
): Promise<{ verified: boolean; enforced: boolean }> {
  const telnyxVault = await getDecryptedVaultValues('telnyx');
  const publicKeyBase64 = telnyxVault.webhookPublicKey?.trim();
  if (!publicKeyBase64) {
    return { verified: true, enforced: false };
  }
  if (!signatureHeader || !timestampHeader) {
    return { verified: false, enforced: true };
  }

  try {
    const signedPayload = Buffer.from(`${timestampHeader}|${rawBody}`, 'utf8');
    const signature = Buffer.from(signatureHeader, 'base64');
    const rawKey = Buffer.from(publicKeyBase64, 'base64');
    // Support raw 32-byte Ed25519 key wrapped in SPKI DER prefix
    const spkiPrefix = Buffer.from('302a300506032b6570032100', 'hex');
    const derKey = rawKey.length === 32 ? Buffer.concat([spkiPrefix, rawKey]) : rawKey;
    const keyObj = crypto.createPublicKey({ key: derKey, format: 'der', type: 'spki' });
    const ok = crypto.verify(null, signedPayload, keyObj, signature);
    return { verified: ok, enforced: true };
  } catch {
    return { verified: false, enforced: true };
  }
}

export async function processTelnyxWebhookPayload(payload: Record<string, unknown>): Promise<{
  eventType: string;
  stagedApprovalId: string | null;
  createdJobTrackingCode: string | null;
  voiceGreeting: string | null;
}> {
  const data = (payload.data as Record<string, unknown> | undefined) ?? {};
  const eventType = String(data.event_type ?? payload.event_type ?? 'unknown');
  const inner = (data.payload as Record<string, unknown> | undefined) ?? payload;

  const fromObj = inner.from as { phone_number?: string } | string | undefined;
  const toObj = (Array.isArray(inner.to) ? inner.to[0] : inner.to) as { phone_number?: string } | string | undefined;
  const fromNumber =
    typeof fromObj === 'string' ? fromObj : String(fromObj?.phone_number ?? inner.from_number ?? 'unknown');
  const toNumber =
    typeof toObj === 'string' ? toObj : String(toObj?.phone_number ?? inner.to_number ?? '+14075550199');
  const callControlId = inner.call_control_id ? String(inner.call_control_id) : null;

  // Missed call -> stage localized text-back (KEVAN HOLD RULE)
  if (
    eventType === 'call.hangup' &&
    /no_answer|timeout|busy|missed|originator_cancel/i.test(String(inner.hangup_cause ?? 'no_answer'))
  ) {
    const lang: LanguageCode = 'en';
    const smsBody = buildLocalizedMissedCallSms(lang);
    const approval = await stageOutboundApproval({
      channel: 'sms',
      recipient: fromNumber,
      language: lang,
      subject: 'Telnyx Missed-Call Text-Back',
      body: smsBody,
      relatedEntityId: callControlId,
      agentName: 'telnyx-voice-sms-dispatcher',
    });

    await recordTelnyxEvent({
      eventType,
      callControlId,
      fromNumber,
      toNumber,
      detectedLanguage: lang,
      urgencyLevel: 'urgent',
      summary: `Missed call from ${fromNumber}; staged text-back (${approval.id}).`,
    });

    return {
      eventType,
      stagedApprovalId: approval.id,
      createdJobTrackingCode: null,
      voiceGreeting: null,
    };
  }

  // Incoming voice call -> return trilingual IVR/AI triage script
  if (eventType === 'call.initiated') {
    await recordTelnyxEvent({
      eventType,
      callControlId,
      fromNumber,
      toNumber,
      detectedLanguage: 'en',
      urgencyLevel: 'standard',
      summary: `Inbound 24/7 dispatch call answered from ${fromNumber}.`,
    });
    return {
      eventType,
      stagedApprovalId: null,
      createdJobTrackingCode: null,
      voiceGreeting:
        'Thank you for calling Central Florida Climate Craft 24/7 dispatch. Press 1 for English, oprima 2 para Espanol, ou digite 3 para Portugues. If water is overflowing or your home is above 85 degrees, stay on the line for immediate emergency routing.',
    };
  }

  // Inbound SMS / MMS symptom triage
  if (eventType === 'message.received') {
    const text = String(inner.text ?? '');
    const mediaList = Array.isArray(inner.media) ? (inner.media as Array<{ url?: string }>) : [];
    const classification = classifySymptomAndUrgency(text);

    const { job } = await createDispatchJob({
      homeownerName: 'SMS Dispatch Caller',
      homeownerPhone: fromNumber,
      preferredLanguage: classification.language,
      propertyAddress: 'Address pending SMS confirmation',
      city: 'Orlando',
      zipCode: '32801',
      utilityProvider: 'OUC',
      symptomCode: classification.symptomCode,
      urgencyLevel: classification.urgencyLevel,
      indoorTempF: classification.indoorTempF,
      vulnerableOccupants: classification.vulnerableOccupants,
      notes: `Inbound SMS: ${text}${mediaList[0]?.url ? ` | Photo: ${mediaList[0].url}` : ''}`,
      sourceChannel: 'telnyx_sms',
    });

    const confirmSms = buildLocalizedBookingConfirmSms({
      lang: classification.language,
      trackingCode: job.trackingCode,
      windowLabel: job.scheduledWindow,
    });

    const approval = await stageOutboundApproval({
      channel: 'sms',
      recipient: fromNumber,
      language: classification.language,
      subject: `Dispatch Confirmation ${job.trackingCode}`,
      body: confirmSms,
      relatedEntityId: job.id,
      agentName: 'telnyx-voice-sms-dispatcher',
    });

    await recordTelnyxEvent({
      eventType,
      callControlId: null,
      fromNumber,
      toNumber,
      detectedLanguage: classification.language,
      urgencyLevel: classification.urgencyLevel,
      summary: `Inbound SMS triaged as ${classification.urgencyLevel} (${job.trackingCode}); reply staged (${approval.id}).`,
    });

    return {
      eventType,
      stagedApprovalId: approval.id,
      createdJobTrackingCode: job.trackingCode,
      voiceGreeting: null,
    };
  }

  await recordTelnyxEvent({
    eventType,
    callControlId,
    fromNumber,
    toNumber,
    detectedLanguage: 'en',
    urgencyLevel: 'standard',
    summary: `Telnyx event ${eventType} logged.`,
  });

  return {
    eventType,
    stagedApprovalId: null,
    createdJobTrackingCode: null,
    voiceGreeting: null,
  };
}
