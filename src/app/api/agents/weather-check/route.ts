import { NextResponse } from 'next/server';
import { runWeatherDispatchCheck } from '@/lib/agents/weather-alert-agent';

export async function POST() {
  const result = await runWeatherDispatchCheck();
  return NextResponse.json({
    ok: true,
    note: 'All outbound weather alerts are staged in the approval queue pending owner approval.',
    ...result,
  });
}
