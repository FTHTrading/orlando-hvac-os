import { describe, expect, it } from 'vitest';
import {
  buildLocalizedMissedCallSms,
  classifySymptomAndUrgency,
} from '../src/lib/agents/telnyx-triage';
import {
  assertReviewPolicyCompliance,
  buildPolicySafeReviewSms,
} from '../src/lib/agents/review-maintenance-agent';
import { computeHeatIndexF, determineBannerMode } from '../src/lib/weather/orlando';

describe('Telnyx Trilingual Triage, Weather Engine & Review Policy Compliance', () => {
  it('classifies Spanish and Portuguese emergency messages accurately', () => {
    const es = classifySymptomAndUrgency('Hola, mi aire no enfría y hay agua goteando en el closet');
    expect(es.language).toBe('es');
    expect(es.symptomCode).toBe('water_leak');
    expect(es.urgencyLevel).toBe('emergency');

    const pt = classifySymptomAndUrgency('Ola, meu ar condicionado nao esta gelando, casa a 88 F com bebe');
    expect(pt.language).toBe('pt');
    expect(pt.indoorTempF).toBe(88);
    expect(pt.vulnerableOccupants).toBe(true);
    expect(pt.urgencyLevel).toBe('emergency');

    expect(buildLocalizedMissedCallSms('es')).toContain('Orlando');
    expect(buildLocalizedMissedCallSms('pt')).toContain('Orlando');
  });

  it('computes heat index and switches banner mode for heatwave and severe storms', () => {
    const hi = computeHeatIndexF(93, 62);
    expect(hi).toBeGreaterThanOrEqual(105);
    expect(determineBannerMode(hi, [])).toBe('HEAT_ADVISORY');
    expect(determineBannerMode(82, [{ event: 'Tropical Storm Warning' }])).toBe('STORM_ALERT');
    expect(determineBannerMode(76, [])).toBe('PROMO_STANDARD');
  });

  it('enforces Google Business Profile policy-safe review guardrails', () => {
    const safeSms = buildPolicySafeReviewSms({
      homeownerName: 'Maria',
      language: 'en',
      reviewUrl: 'https://g.page/r/climatecraftfl/review',
    });
    expect(assertReviewPolicyCompliance(safeSms).compliant).toBe(true);

    expect(
      assertReviewPolicyCompliance('Please mention my tech name Mateo for a $25 discount for a review!').compliant
    ).toBe(false);
    expect(
      assertReviewPolicyCompliance('Leave us a 5-star review on the tablet now while the tech is there.').compliant
    ).toBe(false);
  });
});
