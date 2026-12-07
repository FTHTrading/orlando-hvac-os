import {
  listComfortClubMembers,
  stageOutboundApproval,
  type LanguageCode,
  type OutboundApprovalRecord,
} from '@/lib/db/repository';

const PROHIBITED_REVIEW_PATTERNS: RegExp[] = [
  /mention\s+(my|our|the)?\s*tech(nician)?('?s)?\s+name/i,
  /name\s+the\s+tech/i,
  /gift\s*card|discount\s+for\s+(a\s+)?review|\$\d+\s+off\s+for\s+(a\s+)?review/i,
  /on\s+(the\s+)?tablet\s+now|while\s+(the\s+)?tech\s+is\s+there/i,
  /5[\s-]*star\s+only|only\s+if\s+5/i,
];

/**
 * Enforces Google Business Profile review policy compliance.
 */
export function assertReviewPolicyCompliance(text: string): { compliant: boolean; reason: string | null } {
  for (const pattern of PROHIBITED_REVIEW_PATTERNS) {
    if (pattern.test(text)) {
      return {
        compliant: false,
        reason: `Blocked by GBP Review Policy Guardrail (matched rule: ${pattern.source}).`,
      };
    }
  }
  return { compliant: true, reason: null };
}

export function buildPolicySafeReviewSms(params: {
  homeownerName: string;
  language: LanguageCode;
  reviewUrl: string;
}): string {
  switch (params.language) {
    case 'es':
      return `Hola ${params.homeownerName}, gracias por elegir a Central Florida Climate Craft. Nos encantaria conocer su opinion honesta sobre su servicio reciente: ${params.reviewUrl}`;
    case 'pt':
      return `Ola ${params.homeownerName}, obrigado por escolher a Central Florida Climate Craft. Gostaríamos muito de saber sua avaliacao sincera sobre o atendimento recente: ${params.reviewUrl}`;
    case 'en':
    default:
      return `Hi ${params.homeownerName}, thank you for choosing Central Florida Climate Craft. Whenever convenient, we would appreciate your honest feedback on your recent visit: ${params.reviewUrl}`;
  }
}

export async function stagePolicySafeReviewInvite(params: {
  jobId: string;
  homeownerName: string;
  phone: string;
  language: LanguageCode;
  reviewUrl?: string;
}): Promise<OutboundApprovalRecord> {
  const url = params.reviewUrl ?? 'https://g.page/r/climatecraftfl/review';
  const body = buildPolicySafeReviewSms({
    homeownerName: params.homeownerName,
    language: params.language,
    reviewUrl: url,
  });

  const check = assertReviewPolicyCompliance(body);
  if (!check.compliant) {
    throw new Error(check.reason ?? 'Review policy violation');
  }

  return stageOutboundApproval({
    channel: 'review_sms',
    recipient: params.phone,
    language: params.language,
    subject: 'Post-Service Feedback Invitation',
    body,
    relatedEntityId: params.jobId,
    agentName: 'compliant-review-velocity-agent',
  });
}

export async function stageSemiAnnualTuneUpReminders(): Promise<OutboundApprovalRecord[]> {
  const members = await listComfortClubMembers();
  const staged: OutboundApprovalRecord[] = [];
  for (const member of members) {
    const body = `Central Florida Climate Craft Comfort Club: Your semi-annual cooling tune-up & ${member.filterSize} filter check is scheduled for ${member.nextTuneUpDate} in ${member.city}. Reply CONFIRM to lock your preferred morning window.`;
    const approval = await stageOutboundApproval({
      channel: 'sms',
      recipient: member.phone,
      language: 'en',
      subject: `6-Month Tune-Up Reminder (${member.city})`,
      body,
      relatedEntityId: member.id,
      agentName: 'predictive-tuneup-loop-agent',
    });
    staged.push(approval);
  }
  return staged;
}
