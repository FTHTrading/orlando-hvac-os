/**
 * Explicit Opt-In Local Development Seed Script (`npm run db:seed:dev`)
 * Never imported or executed automatically at application runtime.
 */
import {
  registerNfcEntity,
  createComfortClubMembership,
  createDispatchJob,
} from '../src/lib/db/repository';

async function main() {
  console.log('Seeding local development HVAC data (Central Florida)...');

  await registerNfcEntity({
    tagType: 'unit',
    tagId: 'UNIT-CLIMATE-01',
    label: 'Lake Nona 4.0-Ton Variable-Speed Heat Pump',
    metadata: {
      city: 'Lake Nona',
      zipCode: '32827',
      utilityProvider: 'OUC',
      subdivision: 'Laureate Park',
    },
    unitSpecs: {
      unitLabel: 'Main Home 4.0T Inverter Heat Pump',
      manufacturer: 'Carrier Infinity',
      modelNumber: '25VNA848A003',
      serialNumber: '3124E88412',
      tonnageTenths: 40,
      seer2Tenths: 185,
      refrigerantType: 'R-454B',
      filterSize: '20x25x4 MERV-13',
      installYear: 2024,
      warrantyExpiresAt: '2034-06-15',
      city: 'Lake Nona',
      zipCode: '32827',
      utilityProvider: 'OUC',
    },
  });

  await registerNfcEntity({
    tagType: 'van',
    tagId: 'VAN-407-01',
    label: 'Service Van #1 - South Orange & Lake Nona',
    metadata: { countyZone: 'Orange / Osceola' },
    vanSpecs: {
      vanCode: 'VAN-407-01',
      techName: 'Mateo Alvarez',
      techLicense: 'FL-CAC1821904',
      countyZone: 'Lake Nona / St. Cloud',
      status: 'available',
    },
  });

  await registerNfcEntity({
    tagType: 'tech',
    tagId: 'TECH-MATEO-01',
    label: 'Master Technician Badge - Mateo Alvarez',
    metadata: {
      techName: 'Mateo Alvarez',
      licenseNumber: 'FL-CAC1821904',
      epaCertNumber: 'EPA-608-941022',
    },
  });

  await registerNfcEntity({
    tagType: 'promo',
    tagId: 'STREET-49-LAKENONA',
    label: 'Neighborhood Same-Street $49 Precision Check',
    metadata: {
      subdivision: 'Laureate Park / Lake Nona',
      city: 'Lake Nona',
      zipCode: '32827',
      offerPrice: '$49',
    },
  });

  await createComfortClubMembership({
    homeownerName: 'Elena Rodriguez',
    phone: '+14075550142',
    email: 'elena.sample@example.com',
    city: 'St. Cloud',
    zipCode: '34771',
    planTier: 'priority_plus',
    filterSize: '20x25x1',
  });

  await createDispatchJob({
    homeownerName: 'Carlos Mendes',
    homeownerPhone: '+14075550188',
    preferredLanguage: 'pt',
    propertyAddress: '9420 Tavistock Lakes Blvd',
    city: 'Lake Nona',
    zipCode: '32827',
    utilityProvider: 'OUC',
    unitId: 'UNIT-UNIT-CLIMATE-01',
    symptomCode: 'no_cool',
    urgencyLevel: 'emergency',
    indoorTempF: 86,
    vulnerableOccupants: true,
    notes: 'Warm air from vents since 1:00 PM',
    sourceChannel: 'dev_seed',
  });

  console.log('Development seed complete.');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
