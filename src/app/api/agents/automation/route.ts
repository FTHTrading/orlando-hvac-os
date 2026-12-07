import { NextResponse } from 'next/server';
import { z } from 'zod';
import {
  getBrandProfile,
  listMaskedVaultProviders,
  stageOutboundApproval,
  type ApprovalChannel,
  type LanguageCode,
  type OutboundApprovalRecord,
} from '@/lib/db/repository';

const AutomationPostSchema = z.object({
  action: z.enum([
    'social_all_channels',
    'email_sequence',
    'email_inbox_triage',
    'autofill_doc_package',
  ]),
  language: z.enum(['en', 'es', 'pt']).default('en'),
  topic: z.string().max(180).optional(),
  recipientEmail: z.string().email().optional(),
  homeownerName: z.string().max(120).optional(),
  city: z.string().max(100).optional(),
});

function hasConfiguredValue(
  providers: Awaited<ReturnType<typeof listMaskedVaultProviders>>,
  providerKey: string,
  keys: string[]
): boolean {
  const found = providers.find((p) => p.providerKey === providerKey);
  if (!found) return false;
  return keys.some((k) => Boolean(found.maskedValues[k]?.trim()));
}

export async function GET() {
  const [brand, providers] = await Promise.all([
    getBrandProfile(),
    listMaskedVaultProviders(),
  ]);

  const channels = {
    telnyx: {
      connected: hasConfiguredValue(providers, 'telnyx', ['apiKey', 'phoneNumber']),
      label: 'Telnyx 24/7 Voice & SMS',
    },
    social_ig_fb: {
      connected: hasConfiguredValue(providers, 'social_comms', [
        'metaAccessToken',
        'instagramBusinessId',
        'facebookPageId',
      ]),
      label: 'Instagram & Facebook (Meta Graph)',
    },
    google_business: {
      connected: hasConfiguredValue(providers, 'google_ecosystem', [
        'gbpLocationId',
        'gbpAccessToken',
      ]),
      label: 'Google Business Profile',
    },
    youtube_tiktok_linkedin: {
      connected: hasConfiguredValue(providers, 'social_comms', [
        'youtubeChannelId',
        'tiktokHandle',
        'linkedinOrgId',
      ]),
      label: 'YouTube Shorts, TikTok & LinkedIn',
    },
    email_automation: {
      connected: hasConfiguredValue(providers, 'social_comms', [
        'smtpHost',
        'smtpUser',
        'resendApiKey',
        'emailFromAddress',
      ]),
      label: 'Email Automation (SMTP / Resend)',
    },
  };

  return NextResponse.json({
    ok: true,
    brand: {
      companyName: brand.companyName,
      licenseNumber: brand.licenseNumber,
      dispatchPhone: brand.dispatchPhone,
      serviceRegion: brand.serviceRegion,
    },
    channels,
  });
}

function buildLocalizedDrafts(params: {
  action: z.infer<typeof AutomationPostSchema>['action'];
  language: LanguageCode;
  companyName: string;
  licenseNumber: string;
  dispatchPhone: string;
  city: string;
  topic: string;
  recipientEmail: string;
  homeownerName: string;
}): Array<{
  channel: ApprovalChannel;
  recipient: string;
  subject: string;
  body: string;
  agentName: string;
}> {
  const {
    action,
    language,
    companyName,
    licenseNumber,
    dispatchPhone,
    city,
    topic,
    recipientEmail,
    homeownerName,
  } = params;

  if (action === 'social_all_channels') {
    if (language === 'es') {
      return [
        {
          channel: 'social_ig',
          recipient: `social_ig:${city}`,
          agentName: 'omnichannel-social-agent',
          subject: `Instagram Carrusel (ES): ${topic} en ${city}`,
          body: `[${companyName} | ${licenseNumber}] Hoy completamos ${topic} en ${city}. Proteccion inverter para calor de 95F+ y hasta 30% en credito fiscal federal. Agenda al ${dispatchPhone}.`,
        },
        {
          channel: 'social_fb',
          recipient: `social_fb:${city}`,
          agentName: 'omnichannel-social-agent',
          subject: `Facebook Post Local (ES): ${city}`,
          body: `Vecinos de ${city}: ${companyName} ofrece diagnostico el mismo dia, precios claros Bueno/Mejor/Optimo y tecnicos trilingues 24/7. Llama o envia SMS al ${dispatchPhone}.`,
        },
        {
          channel: 'gbp_post',
          recipient: `gbp_post:${city}`,
          agentName: 'omnichannel-social-agent',
          subject: `Google Business Novedad (ES): ${topic}`,
          body: `Servicio verificado en ${city} (${topic}). Reserva tu afinacion estacional de $69 o inspeccion de emergencia 24/7 con ${companyName} (${licenseNumber}).`,
        },
        {
          channel: 'social_yt',
          recipient: `social_yt:${city}`,
          agentName: 'omnichannel-social-agent',
          subject: `YouTube Short Guion (ES): Tip HVAC ${city}`,
          body: `Clip 30s: Como limpiar el drenaje PVC antes de que el flotador SS2 apague tu aire en Florida Central. Presentado por ${companyName}.`,
        },
        {
          channel: 'social_tiktok',
          recipient: `social_tiktok:${city}`,
          agentName: 'omnichannel-social-agent',
          subject: `TikTok Video Campo (ES): ${topic}`,
          body: `POV tecnico en ${city}: revisando subenfriamiento R-454B y presion estatica de 0.48 IWC bajo el calor de Orlando. ${companyName} | ${dispatchPhone}.`,
        },
        {
          channel: 'social_linkedin',
          recipient: `social_linkedin:${city}`,
          agentName: 'omnichannel-social-agent',
          subject: `LinkedIn Caso Comercial (ES): ${companyName}`,
          body: `Modernizando climatizacion residencial y comercial ligera en ${city} con telemetria digital y cumplimiento EPA 2026.`,
        },
      ];
    }

    if (language === 'pt') {
      return [
        {
          channel: 'social_ig',
          recipient: `social_ig:${city}`,
          agentName: 'omnichannel-social-agent',
          subject: `Instagram Carrossel (PT): ${topic} em ${city}`,
          body: `[${companyName} | ${licenseNumber}] Concluimos hoje ${topic} em ${city}. Desempenho inverter para calor de 95F+ e ate 30% de credito fiscal federal. Ligue ${dispatchPhone}.`,
        },
        {
          channel: 'social_fb',
          recipient: `social_fb:${city}`,
          agentName: 'omnichannel-social-agent',
          subject: `Facebook Post Local (PT): ${city}`,
          body: `Moradores de ${city}: ${companyName} entrega atendimento no mesmo dia, orcamento Bom/Melhor/Ideal e equipe trilingue 24/7 em ${dispatchPhone}.`,
        },
        {
          channel: 'gbp_post',
          recipient: `gbp_post:${city}`,
          agentName: 'omnichannel-social-agent',
          subject: `Google Business Atualizacao (PT): ${topic}`,
          body: `Atendimento verificado em ${city} (${topic}). Garanta sua revisao sazonal de $69 ou plantao 24/7 com ${companyName} (${licenseNumber}).`,
        },
        {
          channel: 'social_yt',
          recipient: `social_yt:${city}`,
          agentName: 'omnichannel-social-agent',
          subject: `YouTube Short Roteiro (PT): Dica HVAC ${city}`,
          body: `Video curto 30s: Como evitar o bloqueio da boia SS2 e vazamentos no armario do ar-condicionado na Florida Central. ${companyName}.`,
        },
        {
          channel: 'social_tiktok',
          recipient: `social_tiktok:${city}`,
          agentName: 'omnichannel-social-agent',
          subject: `TikTok Bastidores (PT): ${topic}`,
          body: `Rotina de tecnico em ${city}: conferindo subresfriamento R-454B e pressao estatica 0.48 IWC. ${companyName} | ${dispatchPhone}.`,
        },
        {
          channel: 'social_linkedin',
          recipient: `social_linkedin:${city}`,
          agentName: 'omnichannel-social-agent',
          subject: `LinkedIn Estudo Tecnico (PT): ${companyName}`,
          body: `Elevando a confiabilidade termica em ${city} com telemetria digital e conformidade total EPA 2026.`,
        },
      ];
    }

    return [
      {
        channel: 'social_ig',
        recipient: `social_ig:${city}`,
        agentName: 'omnichannel-social-agent',
        subject: `Instagram Carousel: ${topic} in ${city}`,
        body: `[${companyName} | ${licenseNumber}] Completed today in ${city}: ${topic}. Built for 95F+ Central Florida cooling demand with 30% Federal 25C tax credit math. Call/SMS ${dispatchPhone}.`,
      },
      {
        channel: 'social_fb',
        recipient: `social_fb:${city}`,
        agentName: 'omnichannel-social-agent',
        subject: `Facebook Community Update: ${city}`,
        body: `${city} homeowners: ${companyName} brings 60-second emergency dispatch, repair-first Good/Better/Best quotes, and EN/ES/PT support 24/7 at ${dispatchPhone}.`,
      },
      {
        channel: 'gbp_post',
        recipient: `gbp_post:${city}`,
        agentName: 'omnichannel-social-agent',
        subject: `Google Business Profile Offer: ${topic}`,
        body: `Verified Central Florida HVAC service in ${city} (${topic}). Book your $69 precision tune-up or same-day repair with ${companyName} (${licenseNumber}).`,
      },
      {
        channel: 'social_yt',
        recipient: `social_yt:${city}`,
        agentName: 'omnichannel-social-agent',
        subject: `YouTube Shorts Script: ${city} Condensate & Surge Tips`,
        body: `30s vertical clip: Why Florida algae trips your SS2 safety switch — and how bi-annual drain treatment prevents ceiling damage. By ${companyName}.`,
      },
      {
        channel: 'social_tiktok',
        recipient: `social_tiktok:${city}`,
        agentName: 'omnichannel-social-agent',
        subject: `TikTok Field POV: ${topic}`,
        body: `Field tech POV in ${city}: dialing in 10.4F R-454B subcooling & 0.48 IWC static pressure under peak heat load. ${companyName} | ${dispatchPhone}.`,
      },
      {
        channel: 'social_linkedin',
        recipient: `social_linkedin:${city}`,
        agentName: 'omnichannel-social-agent',
        subject: `LinkedIn Commercial Brief: ${companyName}`,
        body: `Delivering deterministic energy ROI, EPA 2026 A2L compliance, and NFC equipment passports across ${city} & Greater Orlando.`,
      },
    ];
  }

  if (action === 'email_sequence') {
    if (language === 'es') {
      return [
        {
          channel: 'email',
          recipient: recipientEmail,
          agentName: 'email-automation-agent',
          subject: `Tu Resumen de Climatizacion en ${city} | ${companyName}`,
          body: `Hola ${homeownerName}: Gracias por contactar a ${companyName} (${licenseNumber}). Adjuntamos tus opciones Bueno/Mejor/Optimo con hasta 30% de credito fiscal federal y proteccion Comfort Club en ${city}. Responde a este correo o escribe al ${dispatchPhone}.`,
        },
        {
          channel: 'email',
          recipient: recipientEmail,
          agentName: 'email-automation-agent',
          subject: `Recordatorio 48h: Afinacion Estacional y Filtro MERV | ${companyName}`,
          body: `Hola ${homeownerName}: Manten tu equipo listo para olas de calor de 95F+ en ${city} con la membresia Comfort Club y limpieza preventiva de drenaje PVC.`,
        },
      ];
    }

    if (language === 'pt') {
      return [
        {
          channel: 'email',
          recipient: recipientEmail,
          agentName: 'email-automation-agent',
          subject: `Seu Resumo de Climatizacao em ${city} | ${companyName}`,
          body: `Ola ${homeownerName}: Obrigado por escolher a ${companyName} (${licenseNumber}). Seguem suas opcoes Bom/Melhor/Ideal com ate 30% de credito fiscal federal e plano Comfort Club em ${city}. Fale conosco pelo ${dispatchPhone}.`,
        },
        {
          channel: 'email',
          recipient: recipientEmail,
          agentName: 'email-automation-agent',
          subject: `Lembrete 48h: Revisao de Verao e Filtro MERV | ${companyName}`,
          body: `Ola ${homeownerName}: Mantenha seu ar-condicionado pronto para o calor intenso de ${city} com limpeza preventiva de dreno e atendimento prioritario.`,
        },
      ];
    }

    return [
      {
        channel: 'email',
        recipient: recipientEmail,
        agentName: 'email-automation-agent',
        subject: `Your Upfront HVAC Options & Tax Credit Summary | ${companyName}`,
        body: `Hi ${homeownerName}, thank you for connecting with ${companyName} (${licenseNumber}) in ${city}. Your side-by-side Good/Better/Best options (with 30% Federal 25C tax credit and utility rebate math) are ready. Reply anytime or text ${dispatchPhone}.`,
      },
      {
        channel: 'email',
        recipient: recipientEmail,
        agentName: 'email-automation-agent',
        subject: `48-Hour Check-In: Lock $69 Tune-Up & Storm Surge Shield | ${companyName}`,
        body: `Hi ${homeownerName}, beat the next Central Florida 95F heat advisory with Comfort Club priority scheduling and condensate safety protection.`,
      },
    ];
  }

  if (action === 'email_inbox_triage') {
    const subjects: Record<LanguageCode, string> = {
      en: `Priority Reply Draft (Inbox AI): Immediate Slot Available in ${city}`,
      es: `Borrador Prioritario (Correo IA): Turno Disponible Hoy en ${city}`,
      pt: `Rascunho Prioritario (E-mail IA): Horario Disponivel Hoje em ${city}`,
    };
    const bodies: Record<LanguageCode, string> = {
      en: `Hi ${homeownerName}, our AI dispatch desk reviewed your inbox inquiry for ${city}. We have a licensed technician staging nearby with capacitor, float-switch, and R-454B diagnostics on the truck. Reply CONFIRM or call ${dispatchPhone} (${companyName}, ${licenseNumber}).`,
      es: `Hola ${homeownerName}, nuestro despacho reviso tu correo para ${city}. Tenemos un tecnico licenciado cerca con capacitores, sensores SS2 y diagnostico R-454B listo. Responde CONFIRMAR o llama al ${dispatchPhone} (${companyName}, ${licenseNumber}).`,
      pt: `Ola ${homeownerName}, nossa central analisou seu e-mail para ${city}. Temos um tecnico licenciado proximo com capacitores, boia SS2 e diagnostico R-454B pronto. Responda CONFIRMAR ou ligue para ${dispatchPhone} (${companyName}, ${licenseNumber}).`,
    };
    return [
      {
        channel: 'email',
        recipient: recipientEmail,
        agentName: 'email-inbox-triage-agent',
        subject: subjects[language],
        body: bodies[language],
      },
    ];
  }

  // autofill_doc_package
  const docSubjects: Record<LanguageCode, string> = {
    en: `AI Auto-Filled HVAC Proposal, EPA 2026 & Passport Packet (${city}) | ${companyName}`,
    es: `Paquete PDF Prellenado por IA: Propuesta, EPA 2026 y Pasaporte (${city}) | ${companyName}`,
    pt: `Pacote PDF Preenchido por IA: Proposta, EPA 2026 e Passaporte (${city}) | ${companyName}`,
  };
  const docBodies: Record<LanguageCode, string> = {
    en: `Hello ${homeownerName}, attached is your AI auto-filled ${companyName} (${licenseNumber}) document packet for ${city} in English: Good/Better/Best Proposal (/api/pdfs/proposal-quote?lang=en&autofill=1), EPA 2026 Report (/api/pdfs/diagnostic-epa?lang=en&autofill=1), and Equipment Passport (/api/pdfs/equipment-passport?lang=en&autofill=1).`,
    es: `Hola ${homeownerName}, adjuntamos tu paquete de documentos prellenado por IA de ${companyName} (${licenseNumber}) para ${city} en Espanol: Propuesta (/api/pdfs/proposal-quote?lang=es&autofill=1), Reporte EPA 2026 (/api/pdfs/diagnostic-epa?lang=es&autofill=1) y Pasaporte (/api/pdfs/equipment-passport?lang=es&autofill=1).`,
    pt: `Ola ${homeownerName}, segue seu pacote de documentos preenchido por IA da ${companyName} (${licenseNumber}) para ${city} em Portugues: Proposta (/api/pdfs/proposal-quote?lang=pt&autofill=1), Relatorio EPA 2026 (/api/pdfs/diagnostic-epa?lang=pt&autofill=1) e Passaporte (/api/pdfs/equipment-passport?lang=pt&autofill=1).`,
  };

  return [
    {
      channel: 'email',
      recipient: recipientEmail,
      agentName: 'ai-document-autofill-agent',
      subject: docSubjects[language],
      body: docBodies[language],
    },
  ];
}

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const parsed = AutomationPostSchema.parse(json);

    const [brand, providers] = await Promise.all([
      getBrandProfile(),
      listMaskedVaultProviders(),
    ]);

    const drafts = buildLocalizedDrafts({
      action: parsed.action,
      language: parsed.language,
      companyName: brand.companyName,
      licenseNumber: brand.licenseNumber,
      dispatchPhone: brand.dispatchPhone,
      city: parsed.city?.trim() || 'Lake Nona',
      topic: parsed.topic?.trim() || '18.5 SEER2 Inverter & 2026 EPA R-454B Readiness',
      recipientEmail: parsed.recipientEmail?.trim() || 'homeowner@example.com',
      homeownerName: parsed.homeownerName?.trim() || 'Central FL Homeowner',
    });

    const staged: OutboundApprovalRecord[] = [];
    for (const draft of drafts) {
      const record = await stageOutboundApproval({
        channel: draft.channel,
        recipient: draft.recipient,
        language: parsed.language,
        subject: draft.subject,
        body: draft.body,
        agentName: draft.agentName,
      });
      staged.push(record);
    }

    return NextResponse.json({
      ok: true,
      action: parsed.action,
      language: parsed.language,
      stagedCount: staged.length,
      staged,
      vaultReady: {
        socialCommsConfigured: hasConfiguredValue(providers, 'social_comms', [
          'metaAccessToken',
          'smtpHost',
          'resendApiKey',
          'youtubeChannelId',
        ]),
        telnyxConfigured: hasConfiguredValue(providers, 'telnyx', ['apiKey', 'phoneNumber']),
      },
    });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : 'Automation request failed' },
      { status: 400 }
    );
  }
}
