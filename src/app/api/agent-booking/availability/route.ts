import { NextResponse } from 'next/server';
import { listDispatchJobs, listServiceVans } from '@/lib/db/repository';
import { CENTRAL_FLORIDA_SUBMARKETS } from '@/lib/seo/submarkets';

export async function GET() {
  const [jobs, vans] = await Promise.all([listDispatchJobs(), listServiceVans()]);
  const activeEmergencies = jobs.filter((j) => j.urgencyLevel === 'emergency' && j.status !== 'completed').length;

  return NextResponse.json({
    business: 'Central Florida Climate Craft',
    serviceAreaCounties: ['Orange', 'Osceola', 'Seminole'],
    supportedLanguages: ['en', 'es', 'pt'],
    emergencyDispatchAvailable: true,
    estimatedEmergencyWindow: activeEmergencies > 3 ? '90-120 minutes' : '60-90 minutes',
    activeVansRegistered: vans.length,
    submarketsServed: CENTRAL_FLORIDA_SUBMARKETS.map((s) => ({
      slug: s.slug,
      name: s.name,
      county: s.county,
      zipCodes: s.zipCodes,
    })),
    bookingEndpoint: '/api/agent-booking/schedule',
  });
}
