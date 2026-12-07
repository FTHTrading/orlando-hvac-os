import { stageOutboundApproval, type OutboundApprovalRecord } from '@/lib/db/repository';

export interface SocialProofInput {
  jobId?: string;
  neighborhood: string;
  city: string;
  serviceSummary: string;
  seer2Rating?: string;
  estimatedSavingsPct?: number;
}

export async function generateAndStageSocialProofPosts(
  input: SocialProofInput
): Promise<OutboundApprovalRecord[]> {
  const savings = input.estimatedSavingsPct ?? 28;
  const seerText = input.seer2Rating ? ` (${input.seer2Rating})` : '';

  const posts: Array<{
    channel: 'social_ig' | 'social_fb' | 'gbp_post';
    language: 'en' | 'es' | 'pt';
    subject: string;
    body: string;
  }> = [
    {
      channel: 'social_ig',
      language: 'en',
      subject: `Instagram Proof: ${input.neighborhood}, ${input.city}`,
      body: `Completed today in ${input.neighborhood} (${input.city}, FL): ${input.serviceSummary}${seerText}. Engineered for 3,300+ Central Florida cooling degree days with clean airflow sealing and up to ${savings}% seasonal energy reduction. Book an inspection or emergency service with Central Florida Climate Craft.`,
    },
    {
      channel: 'social_fb',
      language: 'es',
      subject: `Facebook Prueba Local (ES): ${input.neighborhood}, ${input.city}`,
      body: `Instalacion y diagnostico completado en ${input.neighborhood}, ${input.city}: ${input.serviceSummary}${seerText}. Proteccion electrica contra tormentas y calibracion digital para ahorrar hasta ${savings}% en electricidad en Florida Central.`,
    },
    {
      channel: 'gbp_post',
      language: 'pt',
      subject: `Google Business Update (PT): ${input.neighborhood}, ${input.city}`,
      body: `Atendimento concluido em ${input.neighborhood}, ${input.city}: ${input.serviceSummary}${seerText}. Conforto termico confiavel para o verao da Florida Central com ate ${savings}% de economia de energia.`,
    },
  ];

  const staged: OutboundApprovalRecord[] = [];
  for (const post of posts) {
    const record = await stageOutboundApproval({
      channel: post.channel,
      recipient: `${post.channel}:${input.city}`,
      language: post.language,
      subject: post.subject,
      body: post.body,
      relatedEntityId: input.jobId ?? null,
      agentName: 'visual-proof-social-agent',
    });
    staged.push(record);
  }
  return staged;
}
