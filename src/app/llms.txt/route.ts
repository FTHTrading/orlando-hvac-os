import { NextResponse } from 'next/server';
import { CENTRAL_FLORIDA_SUBMARKETS } from '@/lib/seo/submarkets';

export async function GET() {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
  const submarketLines = CENTRAL_FLORIDA_SUBMARKETS.map(
    (s) => `- ${s.name} (${s.county} County, ZIPs ${s.zipCodes.join(', ')}): ${baseUrl}/service-areas/${s.slug}`
  ).join('\n');

  const body = `# Central Florida Climate Craft

> 20+ years of trusted residential and light-commercial HVAC repair, maintenance, and high-efficiency heat pump installation across Greater Orlando (Orange, Osceola, and Seminole Counties, Florida). Instant trilingual support in English, Spanish, and Portuguese.

## Core Services & Operator Platform
- HVAC Contractor Operating System & Signup (hvac.unykorn.ai): ${baseUrl}/platform
- Operator Territory Reservation API: POST ${baseUrl}/api/operator-signup
- Interactive Fillable HVAC PDF Suite: ${baseUrl}/downloads
- 24/7 No-Cool Emergency Dispatch (60-90 minute priority arrival for 85F+ homes, condensate overflows, and vulnerable occupants)
- Repair-First Upfront Good / Better / Best Quotes (automatic 30% Federal 25C tax credit + OUC, Duke Energy, and KUA rebate calculation)
- 2026 EPA HFC Transition Ready (R-454B & R-32 A2L-compliant installations and legacy R-410A service)
- Comfort Club Bi-Annual Preventive Maintenance & Filter Delivery Program

## Central Florida Service Areas
${submarketLines}

## Technical & Consumer Guides
- 2026 R-410A to A2L Refrigerant Transition in Florida: ${baseUrl}/guides/r410a-to-a2l-florida-2026
- Should You Repair or Replace a 10-to-15 Year Old AC in Orlando?: ${baseUrl}/guides/repair-vs-replace-orlando-ac

## Agentic Booking & Availability APIs
- Live Dispatch Availability: GET ${baseUrl}/api/agent-booking/availability
- Schedule Emergency or Maintenance Dispatch: POST ${baseUrl}/api/agent-booking/schedule
- Live Orlando Heat Index & Storm Status: GET ${baseUrl}/api/weather/orlando
`;

  return new NextResponse(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
