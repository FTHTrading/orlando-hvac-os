import { NextResponse } from 'next/server';
import { getAdminOverviewSnapshot } from '@/lib/db/repository';
import { formatCents } from '@/lib/finance/money';
import { CENTRAL_FLORIDA_SUBMARKETS } from '@/lib/seo/submarkets';

export async function GET() {
  const snapshot = await getAdminOverviewSnapshot();

  const boomEraZipDemand = CENTRAL_FLORIDA_SUBMARKETS.map((s) => {
    const jobCount = snapshot.jobs.filter((j) => s.zipCodes.includes(j.zipCode)).length;
    return {
      slug: s.slug,
      name: s.name,
      county: s.county,
      zipCodes: s.zipCodes,
      utilityProvider: s.utilityProvider,
      coolingDegreeDays: s.coolingDegreeDays,
      boomEraNote: s.boomEraNote,
      recordedJobs: jobCount,
    };
  });

  return NextResponse.json({
    ok: true,
    metrics: {
      activeJobs: snapshot.jobs.filter((j) => j.status !== 'completed').length,
      emergencyJobs: snapshot.jobs.filter((j) => j.urgencyLevel === 'emergency' && j.status !== 'completed').length,
      completedJobs: snapshot.jobs.filter((j) => j.status === 'completed').length,
      registeredVans: snapshot.vans.length,
      diagnosticsLogged: snapshot.diagnostics.length,
      refrigerantLogsCount: snapshot.refrigerantLogs.length,
      pendingApprovals: snapshot.approvals.filter((a) => a.status === 'pending').length,
      comfortClubMembers: snapshot.comfortClub.length,
      operatorSignupsCount: snapshot.operatorSignups.length,
      verifiedServiceRecords: snapshot.sealsCount,
    },
    ...snapshot,
    comfortClub: snapshot.comfortClub.map((c) => ({
      ...c,
      monthlyRateCents: c.monthlyRateCents.toString(),
    })),
    operatorSignups: snapshot.operatorSignups.map((s) => ({
      ...s,
      monthlyPlanCents: s.monthlyPlanCents.toString(),
      formattedMonthlyPlan: formatCents(s.monthlyPlanCents),
      estimatedAnnualLiftCents: s.estimatedAnnualLiftCents.toString(),
      formattedEstimatedAnnualLift: formatCents(s.estimatedAnnualLiftCents),
    })),
    boomEraZipDemand,
  });
}
