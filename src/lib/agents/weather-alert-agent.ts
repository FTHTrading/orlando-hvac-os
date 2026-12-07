import { fetchOrlandoWeather } from '@/lib/weather/orlando';
import { listComfortClubMembers, stageOutboundApproval } from '@/lib/db/repository';

export async function runWeatherDispatchCheck(): Promise<{
  weather: Awaited<ReturnType<typeof fetchOrlandoWeather>>;
  stagedCount: number;
  stagedIds: string[];
}> {
  const weather = await fetchOrlandoWeather(true);
  const stagedIds: string[] = [];

  if (!weather.available) {
    return { weather, stagedCount: 0, stagedIds };
  }

  const members = await listComfortClubMembers();
  if (weather.mode === 'STORM_ALERT') {
    const alertTitle = weather.activeAlerts[0]?.event ?? 'Severe Tropical Weather Advisory';
    for (const member of members) {
      const approval = await stageOutboundApproval({
        channel: 'sms',
        recipient: member.phone,
        language: 'en',
        subject: `Storm Prep Advisory: ${alertTitle}`,
        body: `Central Florida Climate Craft Storm Alert (${alertTitle}): Verify your outdoor condenser hurricane tie-down bolts and HVAC surge protector before winds arrive. Need a pre-storm safety check in ${member.city}? Reply STORM.`,
        relatedEntityId: member.id,
        agentName: 'orlando-weather-alert-agent',
      });
      stagedIds.push(approval.id);
    }
  } else if (weather.mode === 'HEAT_ADVISORY' && weather.heatIndexF !== null) {
    for (const member of members) {
      const approval = await stageOutboundApproval({
        channel: 'sms',
        recipient: member.phone,
        language: 'en',
        subject: `Orlando ${weather.heatIndexF}F Heat Advisory Check`,
        body: `Central Florida Climate Craft Heat Advisory (${weather.heatIndexF}F heat index): Change your ${member.filterSize} filter and keep drains clear. Comfort Club priority emergency slots are open today in ${member.city}. Reply COOL if your system feels warm.`,
        relatedEntityId: member.id,
        agentName: 'orlando-weather-alert-agent',
      });
      stagedIds.push(approval.id);
    }
  }

  return { weather, stagedCount: stagedIds.length, stagedIds };
}
