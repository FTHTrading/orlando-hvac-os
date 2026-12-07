import { NextResponse } from 'next/server';
import { fetchOrlandoWeather } from '@/lib/weather/orlando';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const refresh = searchParams.get('refresh') === '1';
  const weather = await fetchOrlandoWeather(refresh);
  return NextResponse.json(weather);
}
