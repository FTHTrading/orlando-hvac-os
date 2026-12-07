export interface SubmarketProfile {
  slug: string;
  name: string;
  county: 'Orange' | 'Osceola' | 'Seminole';
  zipCodes: string[];
  utilityProvider: 'OUC' | 'Duke' | 'KUA';
  boomEraNote: string;
  coolingDegreeDays: number;
  localSummary: string;
  neighborhoods: string[];
  faqs: Array<{ question: string; answer: string }>;
}

export const CENTRAL_FLORIDA_SUBMARKETS: SubmarketProfile[] = [
  {
    slug: 'lake-nona',
    name: 'Lake Nona',
    county: 'Orange',
    zipCodes: ['32827', '32832'],
    utilityProvider: 'OUC',
    boomEraNote: 'High concentration of 2005-2020 master-planned homes requiring variable-speed humidity control and OUC inverter rebates.',
    coolingDegreeDays: 3380,
    localSummary:
      'Same-hour emergency AC dispatch and 18+ SEER2 inverter heat pump retrofits across Laureate Park, Eagle Creek, and NorthLake Park.',
    neighborhoods: ['Laureate Park', 'Eagle Creek', 'NorthLake Park', 'Randall Park', 'Storey Park'],
    faqs: [
      {
        question: 'How fast can a technician reach Lake Nona during a no-cool emergency?',
        answer: 'Our South Orange dispatch van stages near Narcoossee Rd & SR-417 for 45-to-75 minute emergency arrivals.',
      },
      {
        question: 'Does OUC offer rebates for high-efficiency AC upgrades in Lake Nona?',
        answer: 'Yes. Qualifying variable-speed heat pumps in 32827 and 32832 pair OUC rebates up to $1,400 with the 30% Federal 25C tax credit (up to $2,000).',
      },
    ],
  },
  {
    slug: 'st-cloud',
    name: 'St. Cloud',
    county: 'Osceola',
    zipCodes: ['34769', '34771', '34772'],
    utilityProvider: 'OUC',
    boomEraNote: '1997-2007 Narcoossee corridor & Canoe Creek homes reaching peak 18-to-25 year air handler and ductwork replacement age.',
    coolingDegreeDays: 3420,
    localSummary:
      '20-year mechanical craft serving St. Cloud, Narcoossee, and Harmony with repair-first diagnostics, drain safety switches, and R-454B replacements.',
    neighborhoods: ['Harmony', 'Canoe Creek', 'Narcoossee', 'Anthem Park', 'Stevens Plantation'],
    faqs: [
      {
        question: 'Should I repair or replace a 12-year-old AC unit in St. Cloud?',
        answer: 'In Central Florida’s 3,400+ cooling degree days, a 12-year-old R-410A system equals roughly 20 northern years of runtime. We provide side-by-side Good/Better/Best repair vs. replacement math so you decide with zero pressure.',
      },
    ],
  },
  {
    slug: 'kissimmee',
    name: 'Kissimmee',
    county: 'Osceola',
    zipCodes: ['34741', '34743', '34744', '34746'],
    utilityProvider: 'KUA',
    boomEraNote: 'Dense 1995-2007 Buena Ventura Lakes and vacation-corridor systems running heavy summer latent humidity loads.',
    coolingDegreeDays: 3440,
    localSummary:
      'Trilingual EN/ES/PT AC emergency repair, KUA rebate installations, and vacation-home preventive Comfort Club protection.',
    neighborhoods: ['Buena Ventura Lakes', 'Celebration', 'Reunion', 'Tapestry', 'Solivita'],
    faqs: [
      {
        question: 'Do you offer bilingual Spanish and Portuguese service in Kissimmee?',
        answer: 'Yes. Every quote, dispatch tracker, SMS alert, and field technician tablet supports instant English, Spanish, and Portuguese.',
      },
    ],
  },
  {
    slug: 'winter-park',
    name: 'Winter Park',
    county: 'Orange',
    zipCodes: ['32789', '32792'],
    utilityProvider: 'Duke',
    boomEraNote: 'Historic mid-century masonry homes and modern rebuilds needing precision Manual J load sizing and quiet attic duct sealing.',
    coolingDegreeDays: 3340,
    localSummary:
      'Whisper-quiet inverter heat pumps, custom sheet-metal plenums, and pristine air-handler closet retrofits across Winter Park and Maitland.',
    neighborhoods: ['College Quarter', 'Windsong', 'Via Lugano', 'Maitland', 'Baldwin Park'],
    faqs: [
      {
        question: 'Why does my Winter Park home feel clammy even at 72 degrees?',
        answer: 'Oversized single-stage units short-cycle before removing Florida humidity. Variable-speed inverter heat pumps run longer at low speed to keep indoor humidity near 45-48%.',
      },
    ],
  },
  {
    slug: 'dr-phillips',
    name: 'Dr. Phillips',
    county: 'Orange',
    zipCodes: ['32819', '32836'],
    utilityProvider: 'Duke',
    boomEraNote: 'Multi-zone 1995-2006 Sand Lake / Bay Hill estate homes requiring dual-zone balancing and UV coil sanitation.',
    coolingDegreeDays: 3370,
    localSummary:
      'Multi-zone ductwork balancing, whole-home dehumidification, and same-day repair for Bay Hill, Vizcaya, and Windermere border homes.',
    neighborhoods: ['Bay Hill', 'Vizcaya', 'Sand Lake Hills', 'Phillips Landing', 'Orange Tree'],
    faqs: [
      {
        question: 'How much does emergency AC repair cost in Dr. Phillips?',
        answer: 'Common targeted repairs (capacitor, contactor, float switch, drain clearing) typically range from $229 to $385 upfront before any repair begins.',
      },
    ],
  },
  {
    slug: 'sanford',
    name: 'Sanford',
    county: 'Seminole',
    zipCodes: ['32771', '32773'],
    utilityProvider: 'Duke',
    boomEraNote: 'Historic Sanford bungalows and 1998-2007 Lake Monroe corridor homes upgrading from aging R-22/R-410A systems.',
    coolingDegreeDays: 3310,
    localSummary:
      'Licensed Seminole County mechanical diagnostics, Duke Energy rebate upgrades, and storm surge protection across Sanford and Lake Mary.',
    neighborhoods: ['Historic Sanford', 'Mayfair', 'Buckingham Estates', 'Preserve at Lake Monroe'],
    faqs: [
      {
        question: 'Are your Sanford installations hurricane-code compliant?',
        answer: 'Yes. Every outdoor condenser is anchored on a raised concrete hurricane pad with Florida Building Code tie-downs and dedicated HVAC surge protection.',
      },
    ],
  },
  {
    slug: 'hunters-creek',
    name: 'Hunters Creek',
    county: 'Orange',
    zipCodes: ['32837'],
    utilityProvider: 'OUC',
    boomEraNote: 'Prime 1995-2005 boom-era subdivision where original ductwork plenums and 10-14 SEER condensers benefit from high-efficiency upgrades.',
    coolingDegreeDays: 3390,
    localSummary:
      'Rapid-response cooling repair, mastic duct sealing, and OUC rebate system replacements for Hunters Creek and Southchase.',
    neighborhoods: ['Devlin Green', 'Calabay Cove', 'Osprey Park', 'Tanglewood', 'Southchase'],
    faqs: [
      {
        question: 'What is included in a $69 Hunters Creek AC tune-up?',
        answer: 'Full superheat/subcooling check, delta-T measurement, capacitor load test, condensate drain flush, and a verified Equipment Health Passport update.',
      },
    ],
  },
  {
    slug: 'greater-orlando',
    name: 'Greater Orlando',
    county: 'Orange',
    zipCodes: ['32801', '32803', '32806', '32812', '32822'],
    utilityProvider: 'OUC',
    boomEraNote: 'Downtown Orlando, Conway, and MetroWest residential & light-commercial systems running year-round cooling.',
    coolingDegreeDays: 3360,
    localSummary:
      '24/7 Orange, Osceola, and Seminole County emergency dispatch backed by 20+ years of Central Florida mechanical mastery.',
    neighborhoods: ['Conway', 'Delaney Park', 'College Park', 'MetroWest', 'Avalon Park'],
    faqs: [
      {
        question: 'How does the 2026 refrigerant transition affect Orlando homeowners?',
        answer: 'New 2025-2026 residential systems use lower-GWP R-454B or R-32 refrigerants with integrated leak-detection safety sensors. We service legacy R-410A and install 2026-compliant systems.',
      },
    ],
  },
];

export function getSubmarketBySlug(slug: string): SubmarketProfile | undefined {
  return CENTRAL_FLORIDA_SUBMARKETS.find((s) => s.slug === slug);
}
