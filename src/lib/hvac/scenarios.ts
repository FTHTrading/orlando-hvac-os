export type HvacSimModeId =
  | 'inverter_cooling'
  | 'heatwave_98f'
  | 'coil_freeze'
  | 'drain_float_trip'
  | 'capacitor_stress'
  | 'hurricane_surge';

export interface HvacSimModeSpec {
  id: HvacSimModeId;
  label: string;
  shortLabel: string;
  statusTag: string;
  deltaT: string;
  staticPressure: string;
  superheat: string;
  subcooling: string;
  fanRpmFactor: number;
  morphAmplitude: number;
  accentHex: string;
  coilHex: string;
  summary: string;
}

export const HVAC_SIMULATION_MODES: HvacSimModeSpec[] = [
  {
    id: 'inverter_cooling',
    label: '72F Variable-Speed Inverter Cooling',
    shortLabel: '72F Inverter',
    statusTag: 'OPTIMAL STEADY STATE',
    deltaT: '20.1 F',
    staticPressure: '0.48 IWC',
    superheat: '11.8 F',
    subcooling: '10.4 F',
    fanRpmFactor: 1.0,
    morphAmplitude: 0.08,
    accentHex: '#0284C7',
    coilHex: '#38BDF8',
    summary:
      'Long low-stage inverter modulation maintains 46% indoor relative humidity while keeping Orlando kWh draw minimal.',
  },
  {
    id: 'heatwave_98f',
    label: '98F Orlando Heatwave Peak Load',
    shortLabel: '98F Heatwave',
    statusTag: 'STAGE-2 PEAK COOLING',
    deltaT: '19.4 F',
    staticPressure: '0.54 IWC',
    superheat: '13.2 F',
    subcooling: '11.9 F',
    fanRpmFactor: 1.85,
    morphAmplitude: 0.14,
    accentHex: '#E8731C',
    coilHex: '#F5750D',
    summary:
      'High ambient condenser head pressure triggers maximum inverter RPM and automatically opens priority emergency dispatch capacity.',
  },
  {
    id: 'coil_freeze',
    label: 'Low Charge / Evaporator Coil Freeze-Up',
    shortLabel: 'Coil Freeze',
    statusTag: 'AIRFLOW & CHARGE ALERT',
    deltaT: '7.2 F',
    staticPressure: '0.91 IWC',
    superheat: '29.4 F',
    subcooling: '2.1 F',
    fanRpmFactor: 0.55,
    morphAmplitude: 0.05,
    accentHex: '#7DD3FC',
    coilHex: '#BAE6FD',
    summary:
      'Restricted filter or low refrigerant drops suction saturation below 32F, icing the A-coil and starving supply registers.',
  },
  {
    id: 'drain_float_trip',
    label: 'Clogged Condensate Drain & SS2 Float Trip',
    shortLabel: 'Drain Lockout',
    statusTag: '24V SAFETY SHUTOFF',
    deltaT: '0.0 F',
    staticPressure: '0.00 IWC',
    superheat: '--',
    subcooling: '--',
    fanRpmFactor: 0.0,
    morphAmplitude: 0.03,
    accentHex: '#EF4444',
    coilHex: '#F97316',
    summary:
      'Florida humidity algae plugs the primary PVC drain; the SS2 float switch opens the 24V R/Y circuit to prevent ceiling water damage.',
  },
  {
    id: 'capacitor_stress',
    label: 'Weak 45/5 uF Capacitor / Hard-Start Stress',
    shortLabel: 'Capacitor Fault',
    statusTag: 'ELECTRICAL OVER-AMP',
    deltaT: '3.1 F',
    staticPressure: '0.46 IWC',
    superheat: '24.0 F',
    subcooling: '3.5 F',
    fanRpmFactor: 0.25,
    morphAmplitude: 0.17,
    accentHex: '#D97706',
    coilHex: '#FBBF24',
    summary:
      'Measured microfarads drop >6% below nameplate rating under 95F heat, tripping compressor thermal overload until replaced.',
  },
  {
    id: 'hurricane_surge',
    label: 'Tropical Storm & Lightning Surge Shield',
    shortLabel: 'Storm Shield',
    statusTag: 'SURGE & TIE-DOWN ARMED',
    deltaT: 'Standby',
    staticPressure: '0.00 IWC',
    superheat: 'Safe',
    subcooling: 'Safe',
    fanRpmFactor: 0.35,
    morphAmplitude: 0.11,
    accentHex: '#10B981',
    coilHex: '#34D399',
    summary:
      'Dedicated condenser surge arrestor absorbs grid voltage spikes while Florida Building Code tie-downs lock the unit to its raised pad.',
  },
];

export type LifecycleCategory = 'emergency' | 'technical' | 'longevity';

export interface HvacLifecycleStage {
  id: string;
  stageNumber: string;
  category: LifecycleCategory;
  title: string;
  subtitle: string;
  photoPath: string;
  homeownerSymptom: string;
  techTargetSpec: string;
  osWorkflow: string;
  ctaHref: string;
  ctaLabel: string;
}

export const HVAC_LIFECYCLE_SCENARIOS: HvacLifecycleStage[] = [
  {
    id: 'heatwave-capacitor',
    stageNumber: '01',
    category: 'emergency',
    title: '98F Heatwave & Capacitor / Contactor Failure',
    subtitle: 'Outdoor fan stalls or compressor hums loudly during afternoon heat peaks',
    photoPath: '/images/photos/carrier-heat-pump.jpg',
    homeownerSymptom: 'Indoor temp climbs past 84F while condenser sits silent or buzzes.',
    techTargetSpec: 'Verify 45/5 uF capacitor within 6% tolerance, clean pitted contactor, check RLA.',
    osWorkflow: '60s No-Cool Triage -> Priority Dispatch -> Upfront Good/Better/Best Repair Quote',
    ctaHref: '/?view=homeowner#triage',
    ctaLabel: 'Launch 60s No-Cool Triage',
  },
  {
    id: 'condensate-float-trip',
    stageNumber: '02',
    category: 'emergency',
    title: 'Clogged Condensate Drain & SS2 Float Shutoff',
    subtitle: 'Blank thermostat screen or water pooling around the air-handler closet',
    photoPath: '/images/photos/smart-thermostat-live.jpg',
    homeownerSymptom: 'Thermostat suddenly goes blank or pan safety switch shuts down cooling.',
    techTargetSpec: 'Vacuum primary PVC line clear, test 24V float continuity, dose pan bio-tab.',
    osWorkflow: 'Symptom Picker (Water Leak / Blank Screen) -> Instant Tech Alert -> Verified Drain Log',
    ctaHref: '/?view=homeowner#triage',
    ctaLabel: 'Run Leak / Blank Triage',
  },
  {
    id: 'frozen-evaporator-coil',
    stageNumber: '03',
    category: 'emergency',
    title: 'Frozen Evaporator Coil & Static Pressure Choke',
    subtitle: 'Ice buildup on suction line and weak warm airflow from ceiling vents',
    photoPath: '/images/photos/hvac-field-service.jpg',
    homeownerSymptom: 'Airflow drops to a whisper and frost forms on indoor copper lines.',
    techTargetSpec: 'Restore total static < 0.60 IWC, clean blower wheel, verify 18-22F delta-T.',
    osWorkflow: 'OEM Fault Assistant -> Offline Attic Diagnostic Log -> Fillable Diagnostic PDF',
    ctaHref: '/tech',
    ctaLabel: 'Open Field Tech Diagnostic',
  },
  {
    id: 'epa-2026-refrigerant',
    stageNumber: '04',
    category: 'technical',
    title: '2026 EPA R-410A to R-454B / R-32 A2L Service',
    subtitle: 'EPA Section 608 recovery, superheat/subcooling trim, and A2L leak sensors',
    photoPath: '/images/photos/refrigerant-gauge-check.jpg',
    homeownerSymptom: 'Warm supply air or A2L Refrigerant Detection System continuous fan mode.',
    techTargetSpec: 'Target 10-12F subcooling (TXV), log cylinder serial & ounces, verify RDS board.',
    osWorkflow: 'Digital EPA 2026 Log -> Verified Service Record -> Fillable EPA Compliance PDF',
    ctaHref: '/downloads',
    ctaLabel: 'Download Fillable EPA PDF',
  },
  {
    id: 'lightning-hurricane-protection',
    stageNumber: '05',
    category: 'longevity',
    title: 'Florida Lightning Strikes & Hurricane Pad Compliance',
    subtitle: 'Protecting inverter boards from grid surges and wind-rated tie-downs',
    photoPath: '/images/photos/florida-storm-surge.jpg',
    homeownerSymptom: 'Power flicker trips breaker or destroys variable-speed inverter drive.',
    techTargetSpec: 'Dedicated HVAC surge arrestor + raised concrete pad & Florida Code brackets.',
    osWorkflow: 'Live NOAA KMCO Storm Engine -> Header Alert -> Staged Comfort Club Advisory',
    ctaHref: '/service-areas/lake-nona',
    ctaLabel: 'Explore Storm-Ready Specs',
  },
  {
    id: 'inverter-humidity-control',
    stageNumber: '06',
    category: 'longevity',
    title: 'Inverter Variable-Speed Humidity Control (46% RH)',
    subtitle: 'Eliminating sticky 74F indoor air caused by oversized single-stage units',
    photoPath: '/images/photos/inverter-heat-pump-closeup.jpg',
    homeownerSymptom: 'Home feels clammy or smells musty despite thermostat reading 72F.',
    techTargetSpec: 'Variable-speed modulation at 35-100% capacity with 18.5 SEER2 latent removal.',
    osWorkflow: '30% Federal 25C Credit + OUC/Duke/KUA Rebate + Orlando 3,360-CDD kWh ROI Math',
    ctaHref: '/?view=homeowner#quotes',
    ctaLabel: 'Calculate Inverter ROI',
  },
  {
    id: 'copper-brazing-ductwork',
    stageNumber: '07',
    category: 'technical',
    title: 'Nitrogen-Purged Brazing & Attic Duct Sealing',
    subtitle: 'Preventing copper scale, leaky supply plenums, and 130F attic heat gain',
    photoPath: '/images/photos/copper-refrigerant-piping.jpg',
    homeownerSymptom: 'Back bedrooms stay 6 degrees warmer than the hallway thermostat.',
    techTargetSpec: 'Mastic-sealed sheet-metal transitions, R-8 insulated trunks, balanced CFM.',
    osWorkflow: 'Manual J & Static Audit -> Comprehensive Longevity Proposal -> Pre-Filled PDF',
    ctaHref: '/guides/repair-vs-replace-orlando-ac',
    ctaLabel: 'Read Repair vs Replace Math',
  },
  {
    id: 'nfc-passport-comfort-club',
    stageNumber: '08',
    category: 'longevity',
    title: '10-Year Equipment Health Passport & Comfort Club',
    subtitle: 'Tap-and-go air handler stickers and 6-month preventive tune-ups',
    photoPath: '/images/photos/hero-lake-nona-home.jpg',
    homeownerSymptom: 'Forgetting filter dimensions, warranty dates, or service history when selling.',
    techTargetSpec: 'Bi-annual superheat/capacitor verification + MERV filter reminder loop.',
    osWorkflow: 'Physical NFC / QR Sticker (/tap/unit/:id) -> Printable Passport PDF -> Auto Tune-Up',
    ctaHref: '/tap/unit/UNIT-CLIMATE-01',
    ctaLabel: 'Preview NFC Passport',
  },
];
