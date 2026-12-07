import type { UiLang } from './dictionaries';
import {
  HVAC_LIFECYCLE_SCENARIOS,
  HVAC_SIMULATION_MODES,
  type HvacLifecycleStage,
  type HvacSimModeId,
  type HvacSimModeSpec,
} from '@/lib/hvac/scenarios';
import type { OperatorPlanTier } from '@/lib/finance/operator-roi';

export interface SiteCopy {
  platformHero: {
    badge: string;
    title: string;
    subtitle: string;
    ctaReserve: string;
    ctaTour: string;
    ctaDownloadApp: string;
    pillMissedCall: string;
    pillZeroFees: string;
    pillOwnKeys: string;
    liveDeploymentTag: string;
    openHomeownerDemo: string;
    cards: Array<{ title: string; body: string }>;
  };
  scene3d: {
    badge: string;
    title: string;
    simBadge: string;
    webglFallback: string;
    airflowBanner: string;
    hudDeltaT: string;
    hudStatic: string;
    hudSuperheat: string;
    hudSubcool: string;
    selectorPrompt: string;
    modes: Record<
      HvacSimModeId,
      {
        label: string;
        shortLabel: string;
        statusTag: string;
        summary: string;
        deltaT?: string;
        superheat?: string;
        subcooling?: string;
      }
    >;
  };
  downloadApp: {
    badgeDevices: string;
    badgeOffline: string;
    platformSubtitle: string;
    installBtn: string;
    installedBtn: string;
    copyBtn: string;
    copiedBtn: string;
    installingNotice: string;
    installedNotice: string;
    dismissedNotice: string;
    iosFocusNotice: string;
    defaultFocusNotice: string;
    directUrlPrefix: string;
    osTabs: {
      android: { label: string; badge: string; steps: [string, string] };
      ios: { label: string; badge: string; steps: [string, string] };
      desktop: { label: string; badge: string; steps: [string, string] };
    };
    playStoreTitle: string;
    playStoreBody: string;
    brandedTitle: string;
    brandedBodyPrefix: string;
    brandedBodyText: string;
    qrTitle: string;
    qrBadge: string;
    qrGenerating: string;
    roles: {
      homeowner: { label: string; note: string };
      tech: { label: string; note: string };
      admin: { label: string; note: string };
    };
  };
  roiCalculator: {
    badge: string;
    title: string;
    subtitle: string;
    lockBtn: string;
    vansLabel: string;
    vansSuffix: string;
    missedCallsLabel: string;
    missedCallsSuffix: string;
    avgRepairLabel: string;
    avgReplaceLabel: string;
    planLabel: string;
    planOptions: Record<OperatorPlanTier, string>;
    annualLiftLabel: string;
    paybackPrefix: string;
    daySingular: string;
    dayPlural: string;
    perYearSuffix: string;
    monthlyPrefix: string;
    monthlyVs: string;
    monthlySuffix: string;
    missedCallCardTitle: string;
    missedCallCardBody: string;
    replacementCardTitle: string;
    replacementCardBody: string;
    crmSavingsCardTitle: string;
    crmSavingsSuffix: string;
    disclaimer: string;
  };
  lifecycle: {
    badge: string;
    title: string;
    subtitle: string;
    tabs: {
      all: string;
      emergency: string;
      technical: string;
      longevity: string;
    };
    stagePrefix: string;
    categories: {
      emergency: string;
      technical: string;
      longevity: string;
    };
    activeBriefing: string;
    inspectStage: string;
    briefingSuffix: string;
    symptomLabel: string;
    techSpecLabel: string;
    osFlowLabel: string;
    stages: Record<
      string,
      {
        title: string;
        subtitle: string;
        homeownerSymptom: string;
        techTargetSpec: string;
        osWorkflow: string;
        ctaLabel: string;
      }
    >;
  };
  liveTour: {
    badge: string;
    title: string;
    subtitle: string;
    modules: Array<{
      href: string;
      title: string;
      badge: string;
      cta: string;
      summary: string;
    }>;
  };
  pricing: {
    comparisonTitle: string;
    colCapability: string;
    colLegacy: string;
    colHvacOs: string;
    comparisonRows: Array<{ capability: string; legacy: string; hvacOs: string }>;
    pricingBadge: string;
    pricingTitle: string;
    selectedBadge: string;
    perMonth: string;
    selectedContinueBtn: string;
    selectPlanPrefix: string;
    plans: Record<
      OperatorPlanTier,
      {
        name: string;
        badge: string;
        tagline: string;
        includedVansLabel: string;
        features: string[];
      }
    >;
  };
  signup: {
    badge: string;
    title: string;
    subtitle: string;
    summaryTierLabel: string;
    summaryFleetLabel: string;
    summaryAnnualLiftLabel: string;
    vansSuffix: string;
    perMonth: string;
    perYear: string;
    guarantee: string;
    companyLabel: string;
    companyPlaceholder: string;
    ownerLabel: string;
    ownerPlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    metroLabel: string;
    zipLabel: string;
    softwareLabel: string;
    softwareOptions: Array<{ value: string; label: string }>;
    checkTelnyx: string;
    checkNfc: string;
    checkPlayStore: string;
    notesPlaceholder: string;
    submitBtn: string;
    submittingBtn: string;
    errorFallback: string;
    successHeading: string;
    recordLabel: string;
    queueLabel: string;
    downloadPlaybookBtn: string;
  };
  gallery: {
    badge: string;
    title: string;
    pdfCenterBtn: string;
    items: Array<{
      src: string;
      title: string;
      tag: string;
      caption: string;
    }>;
  };
  serviceAreas: {
    badge: string;
    title: string;
    guideA2lBtn: string;
    guideRepairBtn: string;
    countySuffix: string;
    summaries: Record<string, string>;
  };
  downloadsHub: {
    badge: string;
    title: string;
    subtitleBeforeBrand: string;
    subtitleAfterLicense: string;
    downloadAppBtn: string;
    prefillTitle: string;
    homeownerLabel: string;
    homeownerPlaceholder: string;
    cityLabel: string;
    tonnageLabel: string;
    seerLabel: string;
    utilityLabel: string;
    tonnageOptions: Array<{ value: string; label: string }>;
    seerOptions: Array<{ value: string; label: string }>;
    pageSingular: string;
    pagePlural: string;
    fillableBadge: string;
    downloadBtn: string;
    previewBtn: string;
    catalog: Record<
      string,
      {
        title: string;
        subtitle: string;
        fieldsSummary: string;
      }
    >;
  };
}

export const SITE_COPY: Record<UiLang, SiteCopy> = {
  en: {
    platformHero: {
      badge: 'hvac.unykorn.ai | Turnkey HVAC Operating System',
      title: 'Stop Losing $4,200+ Every Week to Missed Calls, Paper Quotes, and Slow Dispatch.',
      subtitle:
        'Launch a complete, white-labeled HVAC operating system under your own brand: 24/7 trilingual (EN/ES/PT) missed-call text-back, Good/Better/Best quotes with 30% Federal Tax Credits, offline Field Tech EPA 2026 tablets, NFC air-handler passports, and Google Play Store apps—with zero per-tech seat fees.',
      ctaReserve: 'Reserve Your Territory in 60s',
      ctaTour: 'Test-Drive Live Portals',
      ctaDownloadApp: 'Download the App Here',
      pillMissedCall: '24/7 Missed-Call Capture',
      pillZeroFees: 'Zero Per-Van Seat Fees',
      pillOwnKeys: 'Your Keys & Own DB',
      liveDeploymentTag: 'LIVE REFERENCE DEPLOYMENT: CENTRAL FLORIDA',
      openHomeownerDemo: 'Open Homeowner Demo',
      cards: [
        { title: 'Brand Studio', body: 'Swap name, license & promos live inside /admin.' },
        { title: 'NFC + QR Stickers', body: 'Turn every air handler into a 1-tap dispatch link.' },
        { title: 'Fillable PDFs', body: '5 AcroForm proposals, EPA logs & agreements.' },
      ],
    },
    scene3d: {
      badge: '3D INTERACTIVE LIQUID GLASS HVAC CORE',
      title: 'Live Thermal Airflow, Coil & Fault State Visualizer',
      simBadge: '3D Interactive Engineering Simulation',
      webglFallback:
        'WebGL preview unavailable on this device; engineering telemetry specs remain active on the right.',
      airflowBanner: 'WARM INTAKE -> CONDITIONED SUPPLY',
      hudDeltaT: 'DELTA-T',
      hudStatic: 'STATIC',
      hudSuperheat: 'SUPERHEAT',
      hudSubcool: 'SUBCOOL',
      selectorPrompt: 'Select Real-World HVAC Condition to Morph 3D Core',
      modes: {
        inverter_cooling: {
          label: '72F Variable-Speed Inverter Cooling',
          shortLabel: '72F Inverter',
          statusTag: 'OPTIMAL STEADY STATE',
          summary:
            'Long low-stage inverter modulation maintains 46% indoor relative humidity while keeping Orlando kWh draw minimal.',
        },
        heatwave_98f: {
          label: '98F Orlando Heatwave Peak Load',
          shortLabel: '98F Heatwave',
          statusTag: 'STAGE-2 PEAK COOLING',
          summary:
            'High ambient condenser head pressure triggers maximum inverter RPM and automatically opens priority emergency dispatch capacity.',
        },
        coil_freeze: {
          label: 'Low Charge / Evaporator Coil Freeze-Up',
          shortLabel: 'Coil Freeze',
          statusTag: 'AIRFLOW & CHARGE ALERT',
          summary:
            'Restricted filter or low refrigerant drops suction saturation below 32F, icing the A-coil and starving supply registers.',
        },
        drain_float_trip: {
          label: 'Clogged Condensate Drain & SS2 Float Trip',
          shortLabel: 'Drain Lockout',
          statusTag: '24V SAFETY SHUTOFF',
          summary:
            'Florida humidity algae plugs the primary PVC drain; the SS2 float switch opens the 24V R/Y circuit to prevent ceiling water damage.',
        },
        capacitor_stress: {
          label: 'Weak 45/5 uF Capacitor / Hard-Start Stress',
          shortLabel: 'Capacitor Fault',
          statusTag: 'ELECTRICAL OVER-AMP',
          summary:
            'Measured microfarads drop >6% below nameplate rating under 95F heat, tripping compressor thermal overload until replaced.',
        },
        hurricane_surge: {
          label: 'Tropical Storm & Lightning Surge Shield',
          shortLabel: 'Storm Shield',
          statusTag: 'SURGE & TIE-DOWN ARMED',
          summary:
            'Dedicated condenser surge arrestor absorbs grid voltage spikes while Florida Building Code tie-downs lock the unit to its raised pad.',
          deltaT: 'Standby',
          superheat: 'Safe',
          subcooling: 'Safe',
        },
      },
    },
    downloadApp: {
      badgeDevices: 'iOS, Android & Desktop App',
      badgeOffline: 'Offline Attic Ready',
      platformSubtitle:
        'Install the live HVAC Operating System on Android, iPhone, iPad, or desktop right here in one tap — and every contractor launch includes a branded Google Play Store (TWA / Capacitor) build package ready for publication.',
      installBtn: 'Download & Install App Now',
      installedBtn: 'App Installed on This Device',
      copyBtn: 'Copy Direct App Link',
      copiedBtn: 'Install Link Copied',
      installingNotice: 'Installing app onto your device...',
      installedNotice: 'Installed cleanly to your device home screen / desktop.',
      dismissedNotice: 'Install prompt dismissed — use the quick steps or phone QR code below anytime.',
      iosFocusNotice:
        'On iPhone/iPad: tap Safari Share -> "Add to Home Screen" below, or scan the QR code from any phone.',
      defaultFocusNotice:
        'Follow the 2-step quick install guide highlighted below or scan the QR code straight from your phone camera.',
      directUrlPrefix: 'Direct install URL:',
      osTabs: {
        android: {
          label: 'Android / Chrome',
          badge: '1-Tap Native Install',
          steps: [
            'Tap "Download & Install App Now" above (or open Chrome menu -> Install app).',
            'Confirm "Install" — the app lands on your Android home screen with offline attic sync and Google Play TWA support.',
          ],
        },
        ios: {
          label: 'iPhone & iPad',
          badge: 'Safari Add to Home Screen',
          steps: [
            'Open this page in Safari and tap the Share icon in the bottom/top toolbar.',
            'Scroll down and tap "Add to Home Screen", then tap "Add" for full-screen native app launch.',
          ],
        },
        desktop: {
          label: 'Windows & Mac',
          badge: 'Desktop Standalone App',
          steps: [
            'Click "Download & Install App Now" above or the install icon in the Chrome / Edge address bar.',
            'Pin directly to your Windows taskbar or Mac Dock for 1-click dispatch desk & field PDF access.',
          ],
        },
      },
      playStoreTitle: 'Google Play Store Ready',
      playStoreBody:
        'Android TWA & Capacitor wrapper included for contractors publishing under their own Google Play listing.',
      brandedTitle: 'Branded for',
      brandedBodyText:
        'Same install delivers Homeowner triage, Offline Field Tech logging, and Dispatch Desk permissions.',
      qrTitle: 'SCAN ON YOUR PHONE',
      qrBadge: 'LIVE QR',
      qrGenerating: 'Generating QR...',
      roles: {
        homeowner: {
          label: 'Homeowner App',
          note: '60s No-Cool triage, upfront Good/Better/Best pricing, live dispatch map & Comfort Club.',
        },
        tech: {
          label: 'Field Tech Tablet',
          note: 'Offline attic checklists, EPA 2026 A2L refrigerant logging, superheat/subcooling & fault AI.',
        },
        admin: {
          label: 'Dispatch Desk',
          note: 'Owner command board, ZIP demand heatmap, approvals, Brand Studio & NFC/QR stickers.',
        },
      },
      brandedBodyPrefix: 'Branded for',
    },
    roiCalculator: {
      badge: 'Exact Integer Revenue Recovery Calculator',
      title: 'How Much Revenue Is Your Fleet Leaving on the Table?',
      subtitle:
        'Adjust your real truck count and weekly missed-call volume to model deterministic monthly recovery and per-seat software savings.',
      lockBtn: 'Lock This Territory & Plan',
      vansLabel: 'Active Service Vans:',
      vansSuffix: 'Vans',
      missedCallsLabel: 'Missed Calls / After-Hours Voicemails per Week:',
      missedCallsSuffix: 'calls/wk',
      avgRepairLabel: 'Average Repair Ticket:',
      avgReplaceLabel: 'Average High-Efficiency Replacement Ticket:',
      planLabel: 'Selected OS Plan Tier',
      planOptions: {
        growth: 'Growth Branch ($299/mo flat)',
        fleet: 'Regional Fleet OS ($599/mo flat)',
        enterprise: 'Multi-Market Enterprise ($1,299/mo flat)',
      },
      annualLiftLabel: 'Projected Annual Revenue Lift & Software Savings',
      paybackPrefix: 'Est. Payback:',
      daySingular: 'Day',
      dayPlural: 'Days',
      perYearSuffix: '/ yr',
      monthlyPrefix: 'Monthly total:',
      monthlyVs: 'vs.',
      monthlySuffix: 'flat platform fee.',
      missedCallCardTitle: 'Missed-Call Recovery (35%)',
      missedCallCardBody:
        'Instant EN/ES/PT Telnyx text-back captures callers before they dial the next Google result.',
      replacementCardTitle: 'Replacement Close Lift',
      replacementCardBody:
        'Good/Better/Best side-by-side proposals with 30% tax credits and kWh ROI math.',
      crmSavingsCardTitle: 'Per-Seat CRM Savings vs. Legacy $350/Van Tools',
      crmSavingsSuffix: '/mo saved',
      disclaimer:
        'Deterministic arithmetic projection calculated directly from your inputs above; actual results vary by call volume, close rate, and market seasonality.',
    },
    lifecycle: {
      badge: 'Real-World Central Florida HVAC Lifecycle',
      title: 'Everything an HVAC System Goes Through — Handled Inside One OS',
      subtitle:
        'Select any real-world failure, EPA 2026 refrigerant compliance workflow, storm surge scenario, or 10-year maintenance milestone below.',
      tabs: {
        all: 'All 8 Scenarios',
        emergency: 'Emergency Failures',
        technical: 'EPA & Technical',
        longevity: 'Storm & Longevity',
      },
      stagePrefix: 'STAGE',
      categories: {
        emergency: 'EMERGENCY',
        technical: 'TECHNICAL',
        longevity: 'LONGEVITY',
      },
      activeBriefing: 'ACTIVE BRIEFING',
      inspectStage: 'Inspect Stage',
      briefingSuffix: 'BRIEFING',
      symptomLabel: 'Homeowner Symptom',
      techSpecLabel: 'Master Tech Spec',
      osFlowLabel: 'Automated OS Flow',
      stages: Object.fromEntries(
        HVAC_LIFECYCLE_SCENARIOS.map((s) => [
          s.id,
          {
            title: s.title,
            subtitle: s.subtitle,
            homeownerSymptom: s.homeownerSymptom,
            techTargetSpec: s.techTargetSpec,
            osWorkflow: s.osWorkflow,
            ctaLabel: s.ctaLabel,
          },
        ])
      ),
    },
    liveTour: {
      badge: 'Zero Vaporware — Everything Is Live Inside This System',
      title: 'Test-Drive Every Production Module Before You Sign Up',
      subtitle:
        'Click any card below to inspect the live homeowner, technician, dispatch, NFC, or fillable PDF experience running right now.',
      modules: [
        {
          href: '/?view=homeowner',
          title: '60-Second No-Cool Triage & Quote Engine',
          badge: 'HOMEOWNER PORTAL',
          cta: 'Test Live Homeowner Flow',
          summary:
            'Instant EN/ES/PT symptom triage, unit photo upload, Good/Better/Best upfront pricing with 30% Federal 25C tax credit, utility rebates, and live dispatch tracker.',
        },
        {
          href: '/tech',
          title: 'Offline Field Tech Tablet & EPA 2026 A2L',
          badge: 'FIELD TECH MODE',
          cta: 'Open Field Tech Tablet',
          summary:
            'Big-button GPS dispatch, superheat/subcooling/delta-T checklist, R-454B/R-32 EPA 608 logging with IndexedDB attic offline sync, and OEM fault lookup.',
        },
        {
          href: '/admin',
          title: 'Owner Desk, Brand Studio & API Vault',
          badge: 'COMMAND CENTER',
          cta: 'Inspect Owner Command Desk',
          summary:
            'Rebrand company name & license in 30 seconds, plug in Telnyx/Stripe/Maps keys via AES-256-GCM vault, monitor ZIP demand, and control the Hold Approval Queue.',
        },
        {
          href: '/tap/unit/UNIT-CLIMATE-01',
          title: 'Physical NFC Air-Handler & QR Stickers',
          badge: 'TAP-AND-GO NFC',
          cta: 'Preview Equipment Passport',
          summary:
            'Homeowners tap the sticker on their air handler to view filter size, SEER2 specs, and trigger 1-tap emergency dispatch; techs tap for full repair history.',
        },
        {
          href: '/downloads',
          title: '5 Executive Fillable AcroForm HVAC PDFs',
          badge: 'FILLABLE PDF SUITE',
          cta: 'Open Fillable PDF Hub',
          summary:
            'Download or pre-fill interactive Proposal Worksheets, EPA 2026 Diagnostic Reports, Equipment Passports, Comfort Club Agreements, and Operator Launch Playbooks.',
        },
      ],
    },
    pricing: {
      comparisonTitle: 'Why HVAC Owners Replace Legacy Per-Seat Software in One Weekend',
      colCapability: 'Capability',
      colLegacy: 'Legacy HVAC Tools',
      colHvacOs: 'hvac.unykorn.ai OS',
      comparisonRows: [
        {
          capability: 'Pricing Structure',
          legacy: '$300-$450 per technician/month + add-on fees',
          hvacOs: 'Flat branch rate — zero per-tech seat penalties',
        },
        {
          capability: 'After-Hours & Missed Calls',
          legacy: 'Voicemail box or expensive third-party call center',
          hvacOs: '24/7 Telnyx Voice/SMS triage + instant EN/ES/PT text-back',
        },
        {
          capability: 'Equipment Stickers & Repeat Calls',
          legacy: 'Paper stickers that fade in Florida humidity',
          hvacOs: 'Tap-and-go NFC + scannable QR Equipment Health Passports',
        },
        {
          capability: '2026 EPA A2L & Proposal Quotes',
          legacy: 'Manual calculators & unformatted quote sheets',
          hvacOs: 'Integer 30% Tax Credit + Utility Rebates + Fillable AcroForm PDFs',
        },
        {
          capability: 'AI Search & Local Submarket SEO',
          legacy: 'Separate $2,000/mo agency retainer required',
          hvacOs: 'Built-in JSON-LD local pages, llms.txt & AI booking APIs',
        },
        {
          capability: 'Customer Data & Outbound Control',
          legacy: 'Platform lock-in & generic auto-blasts',
          hvacOs: 'Your own PostgreSQL + encrypted API Vault + Owner Approval Queue',
        },
      ],
      pricingBadge: 'Flat-Rate Branch Licensing | Bring Your Own API Keys | Zero Long-Term Lock-In',
      pricingTitle: 'Pick Your Fleet Plan & Reserve Your Metro Territory',
      selectedBadge: 'SELECTED',
      perMonth: '/ mo',
      selectedContinueBtn: 'Selected — Continue to Territory Signup',
      selectPlanPrefix: 'Select',
      plans: {
        growth: {
          name: 'Growth Branch',
          badge: 'SOLO & GROWTH',
          tagline: 'For 1-3 truck owner-operators replacing spreadsheets & missed voicemails.',
          includedVansLabel: 'Up to 3 Service Vans (Flat Rate)',
          features: [
            'Branded EN / ES / PT Homeowner Triage & Live Dispatch Tracker',
            'Good / Better / Best Quotes + 30% Tax Credit & Utility Rebate Engine',
            'Field Tech Tablet with Offline EPA 2026 Refrigerant & Delta-T Logging',
            'Telnyx 24/7 Missed-Call Text-Back & Approval Queue Protection',
            '25 Starter NFC Equipment Health Passport Stickers + QR Sheet',
          ],
        },
        fleet: {
          name: 'Regional Fleet OS',
          badge: 'MOST POPULAR',
          tagline: 'For 4-15 truck Central Florida & metro HVAC fleets scaling replacement close rates.',
          includedVansLabel: 'Up to 15 Service Vans (Zero Per-Tech Seat Fees)',
          features: [
            'Everything in Growth Branch + Multi-Van Dispatch & ZIP Demand Matrix',
            'Live NOAA Heat-Index & Severe Storm Banner + Automated Advisory Staging',
            'Local SEO / GEO / AEO Submarket Pages + AI Assistant Booking APIs',
            'Executive Fillable AcroForm PDF Suite Branded to Your Company',
            '100 NFC Equipment Passports, Van Audit Tags & Yard-Sign Promos',
          ],
        },
        enterprise: {
          name: 'Multi-Market Enterprise',
          badge: 'FULL FLEET SCALE',
          tagline: 'For 16+ truck multi-county operators launching custom Android Play Store apps.',
          includedVansLabel: 'Unlimited Service Vans & Multi-County Branches',
          features: [
            'Everything in Regional Fleet OS + Dedicated Custom Domain & White-Label App',
            'Google Play Store (TWA + Capacitor) Packaged Under Your Developer Account',
            'Trilingual Social Visual-Proof & Policy-Safe Google Review Velocity Agents',
            'Encrypted API Vault for Stripe, Financing, Meta Graph, Maps & Diagnostic AI',
            'Priority Onboarding, PostgreSQL Dedicated Instance & 500 NFC Tags',
          ],
        },
      },
    },
    signup: {
      badge: '60-Second Branch Launch Reservation',
      title: 'Claim Your Metro Territory & White-Label HVAC OS',
      subtitle:
        'Reserve your branded instance (`yourcompany.unykorn.ai` or custom domain), starter NFC equipment sticker pack, and local Telnyx 24/7 dispatch number.',
      summaryTierLabel: 'Selected Plan Tier',
      summaryFleetLabel: 'Fleet Size Configured',
      summaryAnnualLiftLabel: 'Projected Annual Uplift',
      vansSuffix: 'Service Vans',
      perMonth: '/mo',
      perYear: '/yr',
      guarantee:
        'Zero spam, zero per-seat surprises. Your onboarding specialist reviews your reservation and sends your Brand Studio & API Vault launch link.',
      companyLabel: 'HVAC Company Name',
      companyPlaceholder: 'Sunshine State Air & Heat LLC',
      ownerLabel: 'Owner / GM Full Name',
      ownerPlaceholder: 'Jordan Ramirez',
      emailLabel: 'Work Email',
      emailPlaceholder: 'jordan@sunshinestatehvac.com',
      phoneLabel: 'Mobile / Dispatch Phone',
      phonePlaceholder: '+14075550175',
      metroLabel: 'Primary Metro / Territory',
      zipLabel: 'Primary HQ ZIP Code',
      softwareLabel: 'Current Dispatch / CRM Software',
      softwareOptions: [
        { value: 'ServiceTitan', label: 'ServiceTitan' },
        { value: 'Housecall Pro', label: 'Housecall Pro' },
        { value: 'Jobber / Workiz', label: 'Jobber / Workiz' },
        { value: 'Spreadsheets / Paper', label: 'Spreadsheets / Paper Invoices' },
        { value: 'New Launch', label: 'New HVAC Branch Launch' },
      ],
      checkTelnyx: '24/7 Local Telnyx Number',
      checkNfc: 'Starter NFC Sticker Pack',
      checkPlayStore: 'Google Play Android App',
      notesPlaceholder: 'Optional notes (e.g. target go-live date, counties served, languages needed)',
      submitBtn: 'Reserve My Territory & Generate Launch Playbook',
      submittingBtn: 'Reserving Your Branch...',
      errorFallback: 'Could not complete reservation',
      successHeading: 'Territory Reserved:',
      recordLabel: 'Record:',
      queueLabel: 'Onboarding queue ID:',
      downloadPlaybookBtn: 'Download Your Branded Launch Playbook PDF',
    },
    gallery: {
      badge: 'Central Florida Mechanical Craftsmanship',
      title: 'Built for 3,300+ Orlando Cooling Hours a Year',
      pdfCenterBtn: 'Open Fillable PDF Center',
      items: [
        {
          src: '/images/photos/carrier-heat-pump.jpg',
          title: 'High-Efficiency Inverter Condenser',
          tag: 'HURRICANE PAD + NEAT LINE SET',
          caption:
            'Variable-speed outdoor heat pump installed on a raised vibration-isolated pad for Central Florida storm resilience.',
        },
        {
          src: '/images/photos/refrigerant-gauge-check.jpg',
          title: 'Digital Manifold & EPA 608 Precision',
          tag: 'R-454B / R-410A SUBCOOLING',
          caption:
            'Gauge manifold verification of superheat, subcooling, and 2026 EPA refrigerant recovery & charge compliance.',
        },
        {
          src: '/images/photos/copper-refrigerant-piping.jpg',
          title: 'Copper Line-Set & Plenum Craft',
          tag: 'NITROGEN-PURGED BRAZING',
          caption:
            'Clean copper suction/liquid line fabrication and sealed sheet-metal air-handler transitions.',
        },
        {
          src: '/images/photos/florida-storm-surge.jpg',
          title: 'Central Florida Lightning & Surge Shield',
          tag: 'NOAA STORM ALERT READY',
          caption:
            'Dedicated condenser surge arrestors and wind-rated tie-downs engineered for afternoon Central Florida lightning storms.',
        },
        {
          src: '/images/photos/smart-thermostat-live.jpg',
          title: 'Precision Indoor Comfort Control',
          tag: '46% RH HUMIDITY TUNING',
          caption:
            'Multi-stage humidity-aware thermostat commissioning tuned for Orlando summer latent loads.',
        },
        {
          src: '/images/photos/ductwork-precision.jpg',
          title: 'Sealed Sheet-Metal Plenum Craft',
          tag: 'STATIC PRESSURE BALANCING',
          caption:
            'Insulated, mastic-sealed trunk ductwork engineered to eliminate attic heat gain and whisper-quiet airflow.',
        },
        {
          src: '/images/photos/hvac-field-service.jpg',
          title: 'Evaporator V-Coil & Airflow Diagnostics',
          tag: '18-22F DELTA-T TARGET',
          caption:
            'Hands-on coil inspection, static pressure testing, and condensate float safety verification.',
        },
        {
          src: '/images/photos/inverter-heat-pump-closeup.jpg',
          title: 'Side-Discharge Inverter Heat Pump',
          tag: '18.5 SEER2 COMPACT FOOTPRINT',
          caption:
            'Ultra-quiet side-discharge inverter condenser ideal for Winter Park, Lake Nona, and zero-lot-line subdivisions.',
        },
      ],
    },
    serviceAreas: {
      badge: 'Orange, Osceola & Seminole Counties',
      title: 'Hyper-Local Central Florida Cooling Guides',
      guideA2lBtn: '2026 A2L Refrigerant Guide',
      guideRepairBtn: 'Repair vs. Replace Math',
      countySuffix: 'County',
      summaries: {
        'lake-nona':
          'Same-hour emergency AC dispatch and 18+ SEER2 inverter heat pump retrofits across Laureate Park, Eagle Creek, and NorthLake Park.',
        'st-cloud':
          '20-year mechanical craft serving St. Cloud, Narcoossee, and Harmony with repair-first diagnostics, drain safety switches, and R-454B replacements.',
        kissimmee:
          'Trilingual EN/ES/PT AC emergency repair, KUA rebate installations, and vacation-home preventive Comfort Club protection.',
        'winter-park':
          'Whisper-quiet inverter heat pumps, custom sheet-metal plenums, and pristine air-handler closet retrofits across Winter Park and Maitland.',
        'dr-phillips':
          'Multi-zone ductwork balancing, whole-home dehumidification, and same-day repair for Bay Hill, Vizcaya, and Windermere border homes.',
        sanford:
          'Licensed Seminole County mechanical diagnostics, Duke Energy rebate upgrades, and storm surge protection across Sanford and Lake Mary.',
        'hunters-creek':
          'Rapid-response cooling repair, mastic duct sealing, and OUC rebate system replacements for Hunters Creek and Southchase.',
        'greater-orlando':
          '24/7 Orange, Osceola, and Seminole County emergency dispatch backed by 20+ years of Central Florida mechanical mastery.',
      },
    },
    downloadsHub: {
      badge: 'Interactive AcroForm Document Suite',
      title: 'Executive Fillable HVAC PDFs & Worksheets',
      subtitleBeforeBrand:
        'Every document below includes live interactive text fields, dropdowns, checkboxes, and signature lines editable in Adobe Acrobat, Chrome, Edge, Apple Preview, and mobile PDF viewers — automatically branded for',
      subtitleAfterLicense: '',
      downloadAppBtn: 'Download the Mobile & Desktop App Here',
      prefillTitle: 'Optional Live Pre-Fill Parameters (Applied to Downloads Below)',
      homeownerLabel: 'Homeowner Name',
      homeownerPlaceholder: 'Optional (leave blank for blank form)',
      cityLabel: 'City / Submarket',
      tonnageLabel: 'System Tonnage',
      seerLabel: 'Current Unit SEER',
      utilityLabel: 'Electric Utility',
      tonnageOptions: [
        { value: '25', label: '2.5 Ton' },
        { value: '30', label: '3.0 Ton' },
        { value: '35', label: '3.5 Ton' },
        { value: '40', label: '4.0 Ton' },
        { value: '50', label: '5.0 Ton' },
      ],
      seerOptions: [
        { value: '10', label: '10 SEER' },
        { value: '12', label: '12 SEER' },
        { value: '14', label: '14 SEER' },
      ],
      pageSingular: 'PAGE',
      pagePlural: 'PAGES',
      fillableBadge: 'FILLABLE PDF',
      downloadBtn: 'Download Fillable',
      previewBtn: 'Preview',
      catalog: {
        'proposal-quote': {
          title: 'Good / Better / Best HVAC Proposal & Rebate Worksheet',
          subtitle:
            'Interactive 2-page homeowner proposal pre-calculated with 30% Federal 25C tax credits, OUC/Duke/KUA rebates, Orlando 3,360-CDD kWh savings, and signature approval.',
          fieldsSummary: '28+ fillable text, dropdown, checkbox & signature fields',
        },
        'diagnostic-epa': {
          title: 'Field Diagnostic & EPA 2026 Refrigerant Compliance Report',
          subtitle:
            '2-page mechanical telemetry sheet covering superheat, subcooling, delta-T, static pressure, capacitor health, 2026 A2L safety checks, and EPA Section 608 recovery/charge logs.',
          fieldsSummary: '32+ fillable telemetry, dropdown, safety & EPA 608 fields',
        },
        'equipment-passport': {
          title: 'Equipment Health Passport & Warranty Certificate',
          subtitle:
            'Executive 1-page homeowner equipment record with model/serial specs, filter dimensions, NFC tap URL, 5-visit maintenance log table, and protection coverage.',
          fieldsSummary: '30+ fillable equipment spec, log table & warranty fields',
        },
        'comfort-club': {
          title: 'Comfort Club Preventive Maintenance Agreement',
          subtitle:
            '1-page membership enrollment & 12-point bi-annual precision tune-up checklist with filter delivery scheduling and heatwave priority dispatch terms.',
          fieldsSummary: '24+ fillable plan tier, 12-point checklist & authorization fields',
        },
        'operator-playbook': {
          title: 'HVAC Operator Launch Playbook & Setup Workbook',
          subtitle:
            '2-page deployment & onboarding workbook for Brand Studio, Telnyx 24/7 dispatch, Stripe/Financing Vault, NFC/QR stickers, and Google Play release.',
          fieldsSummary: '26+ fillable operator readiness checkboxes & status fields',
        },
      },
    },
  },
  es: {
    platformHero: {
      badge: 'hvac.unykorn.ai | Sistema Operativo HVAC Llave en Mano',
      title: 'Deja de Perder $4,200+ Cada Semana por Llamadas Perdidas, Cotizaciones en Papel y Despacho Lento.',
      subtitle:
        'Lanza un sistema operativo HVAC completo bajo tu propia marca: respuesta automatica trilingue (EN/ES/PT) 24/7 a llamadas perdidas, cotizaciones Bueno/Mejor/Optimo con 30% de Credito Fiscal Federal, tabletas offline EPA 2026, pasaportes NFC en equipos y app para Google Play—sin cobros por tecnico.',
      ctaReserve: 'Reserva Tu Territorio en 60s',
      ctaTour: 'Probar Portales en Vivo',
      ctaDownloadApp: 'Descarga la App Aqui',
      pillMissedCall: 'Captura 24/7 de Llamadas',
      pillZeroFees: 'Cero Tarifas por Camioneta',
      pillOwnKeys: 'Tus Claves y Tu Base de Datos',
      liveDeploymentTag: 'IMPLEMENTACION EN VIVO: FLORIDA CENTRAL',
      openHomeownerDemo: 'Abrir Demo para Propietario',
      cards: [
        { title: 'Estudio de Marca', body: 'Cambia nombre, licencia y promos en vivo desde /admin.' },
        { title: 'Stickers NFC + QR', body: 'Convierte cada manejadora en enlace de despacho en 1 toque.' },
        { title: 'PDFs Rellenables', body: '5 propuestas AcroForm, bitacoras EPA y acuerdos.' },
      ],
    },
    scene3d: {
      badge: 'NUCLEO HVAC 3D INTERACTIVO LIQUID GLASS',
      title: 'Visualizador en Vivo de Flujo Termico, Serpentin y Fallas',
      simBadge: 'Simulacion de Ingenieria 3D Interactiva',
      webglFallback:
        'Vista WebGL no disponible en este dispositivo; las especificaciones de telemetria siguen activas a la derecha.',
      airflowBanner: 'RETORNO CALIDO -> SUMINISTRO FRIO',
      hudDeltaT: 'DELTA-T',
      hudStatic: 'ESTATICA',
      hudSuperheat: 'RECALENT.',
      hudSubcool: 'SUBENFRIAM.',
      selectorPrompt: 'Selecciona una Condicion Real HVAC para Transformar el Nucleo 3D',
      modes: {
        inverter_cooling: {
          label: 'Enfriamiento Inverter Velocidad Variable 72F',
          shortLabel: 'Inverter 72F',
          statusTag: 'ESTADO OPTIMO ESTABLE',
          summary:
            'La modulacion continua en baja etapa mantiene 46% de humedad interior reduciendo al minimo el consumo electrico en Orlando.',
        },
        heatwave_98f: {
          label: 'Carga Pico por Ola de Calor 98F en Orlando',
          shortLabel: 'Calor 98F',
          statusTag: 'ENFRIAMIENTO PICO ETAPA 2',
          summary:
            'La alta presion de condensacion activa RPM maximas del inverter y habilita turnos prioritarios de emergencia.',
        },
        coil_freeze: {
          label: 'Bajo Refrigerante / Congelamiento de Evaporador',
          shortLabel: 'Serpentin Congelado',
          statusTag: 'ALERTA DE FLUJO Y CARGA',
          summary:
            'Un filtro obstruido o falta de refrigerante baja la succion por debajo de 32F, congelando el serpentin y cortando el flujo de aire.',
        },
        drain_float_trip: {
          label: 'Drenaje de Condensado Tapado y Corte SS2',
          shortLabel: 'Corte de Drenaje',
          statusTag: 'APAGADO DE SEGURIDAD 24V',
          summary:
            'Las algas por humedad de Florida tapan el PVC primario; el flotador SS2 abre el circuito R/Y de 24V para evitar danos en techos.',
        },
        capacitor_stress: {
          label: 'Capacitor 45/5 uF Debil / Sobrecarga de Arranque',
          shortLabel: 'Falla de Capacitor',
          statusTag: 'SOBRECONSUMO ELECTRICO',
          summary:
            'Los microfaradios caen >6% bajo calor de 95F, disparando la proteccion termica del compresor hasta su reemplazo.',
        },
        hurricane_surge: {
          label: 'Escudo contra Tormentas y Picos Electricos',
          shortLabel: 'Escudo Tormenta',
          statusTag: 'PROTECCION Y ANCLAJE ACTIVOS',
          summary:
            'El supresor dedicado absorbe picos de voltaje mientras los anclajes aprobados por el Codigo de Florida aseguran la unidad.',
          deltaT: 'En Espera',
          superheat: 'Seguro',
          subcooling: 'Seguro',
        },
      },
    },
    downloadApp: {
      badgeDevices: 'App para iOS, Android y Escritorio',
      badgeOffline: 'Lista Sin Senal en Aticos',
      platformSubtitle:
        'Instala el Sistema Operativo HVAC en vivo en Android, iPhone, iPad o computadora aqui mismo con un toque — y cada lanzamiento para contratistas incluye el paquete de marca para Google Play Store (TWA / Capacitor).',
      installBtn: 'Descargar e Instalar App Ahora',
      installedBtn: 'App Instalada en Este Dispositivo',
      copyBtn: 'Copiar Enlace Directo',
      copiedBtn: 'Enlace Copiado',
      installingNotice: 'Instalando la aplicacion en tu dispositivo...',
      installedNotice: 'Instalada correctamente en la pantalla de inicio o escritorio.',
      dismissedNotice:
        'Aviso cerrado — usa los pasos rapidos o el codigo QR del telefono abajo cuando quieras.',
      iosFocusNotice:
        'En iPhone/iPad: toca Compartir en Safari -> "Agregar a inicio" abajo, o escanea el codigo QR desde cualquier celular.',
      defaultFocusNotice:
        'Sigue la guia rapida de 2 pasos resaltada abajo o escanea el codigo QR directo con la camara de tu telefono.',
      directUrlPrefix: 'URL directa de instalacion:',
      osTabs: {
        android: {
          label: 'Android / Chrome',
          badge: 'Instalacion Nativa en 1 Toque',
          steps: [
            'Toca "Descargar e Instalar App Ahora" arriba (o abre el menu de Chrome -> Instalar app).',
            'Confirma "Instalar" — la app queda en tu pantalla de inicio Android con sincronizacion offline en aticos y soporte Google Play TWA.',
          ],
        },
        ios: {
          label: 'iPhone y iPad',
          badge: 'Safari Agregar a Inicio',
          steps: [
            'Abre esta pagina en Safari y toca el icono Compartir en la barra inferior o superior.',
            'Desliza hacia abajo y toca "Agregar a pantalla de inicio", luego confirma en "Agregar" para abrir en pantalla completa.',
          ],
        },
        desktop: {
          label: 'Windows y Mac',
          badge: 'App Independiente de Escritorio',
          steps: [
            'Haz clic en "Descargar e Instalar App Ahora" arriba o en el icono de instalacion en la barra de Chrome / Edge.',
            'Fijala en tu barra de tareas de Windows o Dock de Mac para abrir despacho y PDFs en un clic.',
          ],
        },
      },
      playStoreTitle: 'Lista para Google Play Store',
      playStoreBody:
        'Incluye empaquetado Android TWA y Capacitor para contratistas que publican bajo su propia cuenta de Google Play.',
      brandedTitle: 'Con Marca de',
      brandedBodyText:
        'Una sola instalacion ofrece triaje para propietarios, bitacora offline de tecnicos y panel de despacho.',
      qrTitle: 'ESCANEA EN TU TELEFONO',
      qrBadge: 'QR EN VIVO',
      qrGenerating: 'Generando QR...',
      roles: {
        homeowner: {
          label: 'App Propietario',
          note: 'Triaje sin aire en 60s, opciones Bueno/Mejor/Optimo, rastreo en vivo y Comfort Club.',
        },
        tech: {
          label: 'Tableta Tecnico',
          note: 'Checklists sin senal en aticos, registro EPA 2026 A2L, recalentamiento/subenfriamiento y fallas.',
        },
        admin: {
          label: 'Central Despacho',
          note: 'Tablero del dueno, demanda por ZIP, cola de aprobaciones, Brand Studio y stickers NFC/QR.',
        },
      },
      brandedBodyPrefix: 'Con marca de',
    },
    roiCalculator: {
      badge: 'Calculadora Exacta de Recuperacion de Ingresos',
      title: 'Cuantos Ingresos Esta Dejando Tu Flota Sobre la Mesa?',
      subtitle:
        'Ajusta tu numero real de camionetas y llamadas perdidas semanales para proyectar recuperacion mensual y ahorro frente a licencias por asiento.',
      lockBtn: 'Apartar Territorio y Plan',
      vansLabel: 'Camionetas de Servicio Activas:',
      vansSuffix: 'Camionetas',
      missedCallsLabel: 'Llamadas Perdidas / Buzon Fuera de Horario por Semana:',
      missedCallsSuffix: 'llamadas/sem',
      avgRepairLabel: 'Ticket Promedio de Reparacion:',
      avgReplaceLabel: 'Ticket Promedio de Reemplazo Alta Eficiencia:',
      planLabel: 'Plan del Sistema Seleccionado',
      planOptions: {
        growth: 'Sucursal Crecimiento ($299/mes fijo)',
        fleet: 'Flota Regional OS ($599/mes fijo)',
        enterprise: 'Empresa Multi-Mercado ($1,299/mes fijo)',
      },
      annualLiftLabel: 'Incremento Anual Proyectado y Ahorro en Software',
      paybackPrefix: 'Retorno Est.:',
      daySingular: 'Dia',
      dayPlural: 'Dias',
      perYearSuffix: '/ ano',
      monthlyPrefix: 'Total mensual:',
      monthlyVs: 'vs.',
      monthlySuffix: 'tarifa fija de plataforma.',
      missedCallCardTitle: 'Recuperacion de Llamadas (35%)',
      missedCallCardBody:
        'Respuesta SMS instantanea en EN/ES/PT via Telnyx antes de que llamen al siguiente resultado en Google.',
      replacementCardTitle: 'Mejora en Cierre de Reemplazos',
      replacementCardBody:
        'Propuestas Bueno/Mejor/Optimo lado a lado con credito fiscal 30% y calculo exacto de ahorro kWh.',
      crmSavingsCardTitle: 'Ahorro vs. CRM Tradicional de $350/Camioneta',
      crmSavingsSuffix: '/mes ahorrados',
      disclaimer:
        'Proyeccion aritmetica exacta calculada con tus entradas; los resultados reales varian segun volumen de llamadas, tasa de cierre y estacionalidad.',
    },
    lifecycle: {
      badge: 'Ciclo de Vida Real HVAC en Florida Central',
      title: 'Todo lo que Atraviesa un Sistema HVAC — Resuelto en Un Solo Sistema',
      subtitle:
        'Selecciona cualquier falla real, cumplimiento refrigerante EPA 2026, escenario de tormenta electrica o hito de mantenimiento a 10 anos.',
      tabs: {
        all: 'Los 8 Escenarios',
        emergency: 'Fallas de Emergencia',
        technical: 'EPA y Tecnico',
        longevity: 'Tormenta y Longevidad',
      },
      stagePrefix: 'ETAPA',
      categories: {
        emergency: 'EMERGENCIA',
        technical: 'TECNICO',
        longevity: 'LONGEVIDAD',
      },
      activeBriefing: 'RESUMEN ACTIVO',
      inspectStage: 'Ver Etapa',
      briefingSuffix: 'DETALLE',
      symptomLabel: 'Sintoma del Propietario',
      techSpecLabel: 'Especificacion del Tecnico',
      osFlowLabel: 'Flujo Automatizado del Sistema',
      stages: {
        'heatwave-capacitor': {
          title: 'Ola de Calor 98F y Falla de Capacitor / Contactor',
          subtitle: 'El ventilador exterior se detiene o el compresor zumba en horas pico',
          homeownerSymptom: 'La casa sube de 84F mientras el condensador queda apagado o zumbando.',
          techTargetSpec: 'Verificar capacitor 45/5 uF dentro del 6%, limpiar contactor y medir amperaje RLA.',
          osWorkflow: 'Triaje 60s -> Despacho Prioritario -> Opciones Claras Bueno/Mejor/Optimo',
          ctaLabel: 'Iniciar Triaje Sin Aire (60s)',
        },
        'condensate-float-trip': {
          title: 'Drenaje Tapado y Corte por Flotador SS2',
          subtitle: 'Termostato en blanco o agua acumulandose en el closet de la manejadora',
          homeownerSymptom: 'El termostato se apaga de golpe o el interruptor de bandeja corta el frio.',
          techTargetSpec: 'Limpiar PVC primario al vacio, probar continuidad 24V y aplicar pastilla antibiofilm.',
          osWorkflow: 'Selector (Fuga / Pantalla Apagada) -> Alerta al Tecnico -> Registro Verificado',
          ctaLabel: 'Reportar Fuga / Apagado',
        },
        'frozen-evaporator-coil': {
          title: 'Serpentin Evaporador Congelado y Presion Estatica',
          subtitle: 'Hielo en tuberia de succion y flujo debil de aire tibio en rejillas',
          homeownerSymptom: 'Sale apenas un hilo de aire y se forma escarcha en la tuberia interior.',
          techTargetSpec: 'Restaurar estatica total < 0.60 IWC, limpiar turbina y validar delta-T 18-22F.',
          osWorkflow: 'Asistente Codigos OEM -> Registro Offline en Atico -> PDF Diagnostico Rellenable',
          ctaLabel: 'Abrir Diagnostico de Campo',
        },
        'epa-2026-refrigerant': {
          title: 'Transicion EPA 2026 R-410A a R-454B / R-32 A2L',
          subtitle: 'Recuperacion EPA 608, ajuste recalentamiento/subenfriamiento y sensores A2L',
          homeownerSymptom: 'Aire tibio o ventilador continuo por activacion de sensor de fuga A2L.',
          techTargetSpec: 'Ajustar subenfriamiento 10-12F (TXV), registrar serie de cilindro y placa RDS.',
          osWorkflow: 'Bitacora Digital EPA 2026 -> Registro Verificado -> PDF Cumplimiento Rellenable',
          ctaLabel: 'Descargar PDF EPA Rellenable',
        },
        'lightning-hurricane-protection': {
          title: 'Proteccion contra Rayos y Base Antihuracanes en Florida',
          subtitle: 'Blindaje de tarjetas inverter ante picos electricos y anclajes normativos',
          homeownerSymptom: 'Un corte de luz dispara el breaker o dana la tarjeta inverter variable.',
          techTargetSpec: 'Supresor dedicado HVAC + base elevada de concreto y sujetadores Codigo Florida.',
          osWorkflow: 'Motor Tormentas NOAA KMCO -> Alerta en Cabecera -> Aviso Comfort Club',
          ctaLabel: 'Ver Especificaciones de Tormenta',
        },
        'inverter-humidity-control': {
          title: 'Control Inverter de Humedad (46% HR)',
          subtitle: 'Eliminando la sensacion humeda a 74F causada por equipos de una etapa sobredimensionados',
          homeownerSymptom: 'La casa se siente pegajosa o con olor a humedad aunque marque 72F.',
          techTargetSpec: 'Modulacion variable 35-100% con 18.5 SEER2 de extraccion latente de humedad.',
          osWorkflow: 'Credito 25C 30% + Reembolsos OUC/Duke/KUA + Calculo ROI 3,360-CDD Orlando',
          ctaLabel: 'Calcular ROI Inverter',
        },
        'copper-brazing-ductwork': {
          title: 'Soldadura con Nitrogeno y Sellado de Ductos en Atico',
          subtitle: 'Evitando escoria en cobre, fugas en plenums y ganancia termica a 130F',
          homeownerSymptom: 'Los cuartos traseros quedan 6 grados mas calientes que el pasillo central.',
          techTargetSpec: 'Transiciones selladas con masilla, ductos troncales R-8 y caudal CFM balanceado.',
          osWorkflow: 'Auditoria Manual J y Estatica -> Propuesta Longevidad -> PDF Prellenado',
          ctaLabel: 'Ver Matematica Reparar vs. Reemplazar',
        },
        'nfc-passport-comfort-club': {
          title: 'Pasaporte Digital a 10 Anos y Comfort Club',
          subtitle: 'Etiquetas NFC en manejadoras y afinaciones preventivas cada 6 meses',
          homeownerSymptom: 'Olvidar tamano de filtros, vencimiento de garantia o historial al vender.',
          techTargetSpec: 'Verificacion semestral de recalentamiento y capacitor + alertas de filtro MERV.',
          osWorkflow: 'Sticker NFC / QR (/tap/unit/:id) -> PDF Pasaporte Imprimible -> Auto-Mantenimiento',
          ctaLabel: 'Ver Demo Pasaporte NFC',
        },
      },
    },
    liveTour: {
      badge: 'Cero Promesas Vacias — Todo Corre en Vivo Dentro del Sistema',
      title: 'Prueba Cada Modulo de Produccion Antes de Registrarte',
      subtitle:
        'Haz clic en cualquier tarjeta para inspeccionar en vivo el portal de clientes, tableta tecnica, despacho, NFC o PDFs rellenables.',
      modules: [
        {
          href: '/?view=homeowner',
          title: 'Triaje Sin Aire 60s y Motor de Cotizacion',
          badge: 'PORTAL PROPIETARIO',
          cta: 'Probar Flujo de Cliente',
          summary:
            'Triaje instantaneo EN/ES/PT, carga de foto de placa, precios transparentes Bueno/Mejor/Optimo con credito fiscal 30%, reembolsos y rastreo en vivo.',
        },
        {
          href: '/tech',
          title: 'Tableta de Tecnico Offline y EPA 2026 A2L',
          badge: 'MODO TECNICO',
          cta: 'Abrir Tableta Tecnica',
          summary:
            'Despacho GPS con botones grandes, checklist recalentamiento/subenfriamiento/delta-T, bitacora R-454B/R-32 sin senal y asistente de fallas OEM.',
        },
        {
          href: '/admin',
          title: 'Panel del Dueno, Brand Studio y Boveda API',
          badge: 'CENTRO DE MANDO',
          cta: 'Inspeccionar Centro de Mando',
          summary:
            'Personaliza marca y licencia en 30 segundos, conecta claves Telnyx/Stripe/Maps cifradas con AES-256-GCM, mira demanda ZIP y controla aprobaciones.',
        },
        {
          href: '/tap/unit/UNIT-CLIMATE-01',
          title: 'Stickers Fisicos NFC en Manejadora y QR',
          badge: 'NFC AL INSTANTE',
          cta: 'Ver Pasaporte del Equipo',
          summary:
            'El cliente toca el sticker para ver tamano de filtro, specs SEER2 y pedir auxilio en 1 toque; el tecnico ve todo el historial mecanico.',
        },
        {
          href: '/downloads',
          title: '5 PDFs Ejecutivos AcroForm Rellenables',
          badge: 'SUITE PDF RELLENABLE',
          cta: 'Abrir Centro de PDFs',
          summary:
            'Descarga o prellena Hojas de Propuesta, Reportes EPA 2026, Pasaportes de Equipo, Contratos Comfort Club y Guias de Lanzamiento.',
        },
      ],
    },
    pricing: {
      comparisonTitle: 'Por Que los Duenos Reemplazan Software por Asiento en Un Fin de Semana',
      colCapability: 'Capacidad',
      colLegacy: 'Herramientas Tradicionales',
      colHvacOs: 'Sistema hvac.unykorn.ai',
      comparisonRows: [
        {
          capability: 'Estructura de Precios',
          legacy: '$300-$450 por tecnico al mes + modulos extra',
          hvacOs: 'Tarifa fija por sucursal — cero multas por tecnico adicional',
        },
        {
          capability: 'Llamadas Perdidas y Nocturnas',
          legacy: 'Buzon de voz o call center externo costoso',
          hvacOs: 'Triaje Voz/SMS Telnyx 24/7 + respuesta EN/ES/PT inmediata',
        },
        {
          capability: 'Etiquetas de Equipo y Recompra',
          legacy: 'Calcomanias de papel que se borran con la humedad',
          hvacOs: 'Pasaportes digitales NFC + QR resistentes en cada manejadora',
        },
        {
          capability: 'EPA 2026 A2L y Propuestas',
          legacy: 'Calculadoras manuales y hojas sin formato',
          hvacOs: 'Credito Fiscal 30% exacto + Reembolsos + PDFs Rellenables AcroForm',
        },
        {
          capability: 'SEO Local y Buscadores AI',
          legacy: 'Requiere agencia externa de $2,000/mes aparte',
          hvacOs: 'Paginas locales JSON-LD, llms.txt y APIs de reserva integradas',
        },
        {
          capability: 'Control de Datos y Envios',
          legacy: 'Plataforma cerrada y mensajes masivos sin control',
          hvacOs: 'Tu propia base PostgreSQL + boveda cifrada + cola de aprobacion',
        },
      ],
      pricingBadge: 'Licencia Fija por Sucursal | Trae Tus Propias Claves API | Sin Contratos Forzosos',
      pricingTitle: 'Elige Tu Plan de Flota y Reserva Tu Territorio',
      selectedBadge: 'SELECCIONADO',
      perMonth: '/ mes',
      selectedContinueBtn: 'Seleccionado — Continuar al Registro de Territorio',
      selectPlanPrefix: 'Elegir',
      plans: {
        growth: {
          name: 'Sucursal Crecimiento',
          badge: 'INICIO Y CRECIMIENTO',
          tagline: 'Para duenos-operadores de 1-3 camionetas dejando atras hojas de calculo.',
          includedVansLabel: 'Hasta 3 Camionetas (Tarifa Fija)',
          features: [
            'Triaje trilingue EN / ES / PT y rastreador en vivo con tu marca',
            'Opciones Bueno / Mejor / Optimo + motor de credito 30% y reembolsos',
            'Tableta de campo con registro offline EPA 2026 y delta-T',
            'Recuperacion de llamadas perdidas Telnyx 24/7 con cola de aprobacion',
            '25 stickers iniciales NFC Pasaporte de Equipo + hoja QR',
          ],
        },
        fleet: {
          name: 'Flota Regional OS',
          badge: 'MAS POPULAR',
          tagline: 'Para flotas de 4-15 camionetas escalando cierres de reemplazo.',
          includedVansLabel: 'Hasta 15 Camionetas (Cero Cobros por Tecnico)',
          features: [
            'Todo lo anterior + despacho multiflota y matriz de demanda por ZIP',
            'Banner en vivo NOAA de calor extremo y tormentas con alertas automaticas',
            'Paginas locales SEO / GEO / AEO + APIs de agenda para asistentes AI',
            'Suite ejecutiva de PDFs AcroForm rellenables con tu marca',
            '100 pasaportes NFC, etiquetas de camioneta y codigos de promocion',
          ],
        },
        enterprise: {
          name: 'Empresa Multi-Mercado',
          badge: 'ESCALA TOTAL',
          tagline: 'Para operadores con 16+ camionetas lanzando su propia app en Google Play.',
          includedVansLabel: 'Camionetas Ilimitadas y Multiples Condados',
          features: [
            'Todo lo anterior + dominio dedicado y aplicacion 100% marca blanca',
            'Empaquetado Google Play Store (TWA + Capacitor) en tu propia cuenta',
            'Agentes trilingues de prueba visual y resenas de Google sin riesgo',
            'Boveda API cifrada para Stripe, financiamiento, Meta, Mapas e IA',
            'Onboarding prioritario, instancia PostgreSQL dedicada y 500 tags NFC',
          ],
        },
      },
    },
    signup: {
      badge: 'Reserva de Lanzamiento en 60 Segundos',
      title: 'Reclama Tu Territorio Metro y Sistema Marca Blanca',
      subtitle:
        'Reserva tu instancia propia (`tuempresa.unykorn.ai` o dominio personalizado), paquete inicial de stickers NFC y linea local Telnyx 24/7.',
      summaryTierLabel: 'Plan Seleccionado',
      summaryFleetLabel: 'Tamano de Flota',
      summaryAnnualLiftLabel: 'Incremento Anual Proyectado',
      vansSuffix: 'Camionetas',
      perMonth: '/mes',
      perYear: '/ano',
      guarantee:
        'Cero spam y cero sorpresas por asiento. Tu especialista revisa tu reserva y envia tu enlace de configuracion Brand Studio y Boveda API.',
      companyLabel: 'Nombre de Tu Empresa HVAC',
      companyPlaceholder: 'Sunshine State Air & Heat LLC',
      ownerLabel: 'Nombre Completo del Dueno / Gerente',
      ownerPlaceholder: 'Jordan Ramirez',
      emailLabel: 'Correo Laboral',
      emailPlaceholder: 'jordan@sunshinestatehvac.com',
      phoneLabel: 'Telefono Movil / Despacho',
      phonePlaceholder: '+14075550175',
      metroLabel: 'Area Metropolitana / Territorio Principal',
      zipLabel: 'Codigo Postal HQ (ZIP)',
      softwareLabel: 'Software Actual de Despacho / CRM',
      softwareOptions: [
        { value: 'ServiceTitan', label: 'ServiceTitan' },
        { value: 'Housecall Pro', label: 'Housecall Pro' },
        { value: 'Jobber / Workiz', label: 'Jobber / Workiz' },
        { value: 'Spreadsheets / Paper', label: 'Hojas de Calculo / Papel' },
        { value: 'New Launch', label: 'Nuevo Lanzamiento HVAC' },
      ],
      checkTelnyx: 'Numero Local Telnyx 24/7',
      checkNfc: 'Pack Inicial Stickers NFC',
      checkPlayStore: 'App Android Google Play',
      notesPlaceholder: 'Notas opcionales (ej. fecha meta, condados atendidos, idiomas)',
      submitBtn: 'Reservar Mi Territorio y Generar Guia de Lanzamiento',
      submittingBtn: 'Reservando Tu Sucursal...',
      errorFallback: 'No se pudo completar la reserva',
      successHeading: 'Territorio Reservado:',
      recordLabel: 'Registro:',
      queueLabel: 'ID en cola de aprobacion:',
      downloadPlaybookBtn: 'Descargar Tu Guia PDF de Lanzamiento con Marca',
    },
    gallery: {
      badge: 'Maestria Mecanica en Florida Central',
      title: 'Construido para Mas de 3,300 Horas de Aire al Ano en Orlando',
      pdfCenterBtn: 'Abrir Centro de PDFs Rellenables',
      items: [
        {
          src: '/images/photos/carrier-heat-pump.jpg',
          title: 'Condensador Inverter Alta Eficiencia',
          tag: 'BASE ANTIHURACANES + LINEA LIMPIA',
          caption:
            'Bomba de calor exterior de velocidad variable montada en base elevada antivibracion resistente a tormentas.',
        },
        {
          src: '/images/photos/refrigerant-gauge-check.jpg',
          title: 'Manometro Digital y Precision EPA 608',
          tag: 'SUBENFRIAMIENTO R-454B / R-410A',
          caption:
            'Verificacion exacta de recalentamiento, subenfriamiento y cumplimiento EPA 2026 de carga y recuperacion.',
        },
        {
          src: '/images/photos/copper-refrigerant-piping.jpg',
          title: 'Soldadura en Cobre y Plenum Sellado',
          tag: 'BRAZING PURGADO CON NITROGENO',
          caption:
            'Fabricacion limpia de lineas de succion/liquido y transiciones hermeticas en manejadora.',
        },
        {
          src: '/images/photos/florida-storm-surge.jpg',
          title: 'Escudo contra Rayos y Picos en Florida',
          tag: 'LISTO PARA ALERTAS NOAA',
          caption:
            'Supresores dedicados en condensador y anclajes aprobados para tormentas electricas vespertinas.',
        },
        {
          src: '/images/photos/smart-thermostat-live.jpg',
          title: 'Control de Confort y Humedad Interior',
          tag: 'AJUSTE DE HUMEDAD 46% HR',
          caption:
            'Puesta en marcha multietapa calibrada para las cargas latentes de humedad del verano en Orlando.',
        },
        {
          src: '/images/photos/ductwork-precision.jpg',
          title: 'Ducteria Metalica y Plenums Sellados',
          tag: 'BALANCEO DE PRESION ESTATICA',
          caption:
            'Ductos troncales aislados y sellados con masilla para eliminar ganancia termica en aticos.',
        },
        {
          src: '/images/photos/hvac-field-service.jpg',
          title: 'Diagnostico de Serpentin V y Flujo',
          tag: 'META DELTA-T 18-22F',
          caption:
            'Inspeccion directa de serpentin, pruebas de presion estatica y verificacion de seguridad en drenaje.',
        },
        {
          src: '/images/photos/inverter-heat-pump-closeup.jpg',
          title: 'Bomba de Calor Inverter Descarga Lateral',
          tag: '18.5 SEER2 DISENO COMPACTO',
          caption:
            'Condensador ultrasilencioso ideal para patios estrechos en Winter Park y Lake Nona.',
        },
      ],
    },
    serviceAreas: {
      badge: 'Condados de Orange, Osceola y Seminole',
      title: 'Guias Locales de Climatizacion en Florida Central',
      guideA2lBtn: 'Guia Refrigerante A2L 2026',
      guideRepairBtn: 'Reparar vs. Reemplazar',
      countySuffix: 'Condado',
      summaries: {
        'lake-nona':
          'Despacho de emergencia en la misma hora e instalaciones inverter 18+ SEER2 en Laureate Park, Eagle Creek y NorthLake Park.',
        'st-cloud':
          '20 anos sirviendo a St. Cloud, Narcoossee y Harmony con diagnostico honesto, interruptores de drenaje y reemplazos R-454B.',
        kissimmee:
          'Reparacion de emergencia trilingue EN/ES/PT, reembolsos KUA y proteccion preventiva Comfort Club para hogares y rentas.',
        'winter-park':
          'Bombas de calor inverter ultrasilenciosas, plenums a medida y renovacion de closets de aire en Winter Park y Maitland.',
        'dr-phillips':
          'Balanceo de ductos multizona, deshumidificacion integral y servicio el mismo dia para Bay Hill, Vizcaya y Windermere.',
        sanford:
          'Diagnostico mecanico licenciado en el condado Seminole, mejoras con reembolso Duke Energy y proteccion contra tormentas.',
        'hunters-creek':
          'Reparacion rapida de enfriamiento, sellado de ductos y reemplazos con reembolso OUC en Hunters Creek y Southchase.',
        'greater-orlando':
          'Despacho de emergencia 24/7 en los condados de Orange, Osceola y Seminole respaldado por mas de 20 anos de experiencia.',
      },
    },
    downloadsHub: {
      badge: 'Suite Interactiva de Documentos AcroForm',
      title: 'PDFs Ejecutivos Rellenables y Hojas HVAC',
      subtitleBeforeBrand:
        'Cada documento incluye campos de texto interactivos, listas desplegables, casillas y lineas de firma editables en Adobe Acrobat, Chrome, Edge, Vista Previa y celulares — personalizados para',
      subtitleAfterLicense: '',
      downloadAppBtn: 'Descarga la App Movil y de Escritorio Aqui',
      prefillTitle: 'Parametros Opcionales de Prellenado en Vivo (Aplicados Abajo)',
      homeownerLabel: 'Nombre del Propietario',
      homeownerPlaceholder: 'Opcional (dejar vacio para formulario en blanco)',
      cityLabel: 'Ciudad / Submercado',
      tonnageLabel: 'Capacidad (Toneladas)',
      seerLabel: 'SEER Actual del Equipo',
      utilityLabel: 'Compania Electrica',
      tonnageOptions: [
        { value: '25', label: '2.5 Toneladas' },
        { value: '30', label: '3.0 Toneladas' },
        { value: '35', label: '3.5 Toneladas' },
        { value: '40', label: '4.0 Toneladas' },
        { value: '50', label: '5.0 Toneladas' },
      ],
      seerOptions: [
        { value: '10', label: '10 SEER' },
        { value: '12', label: '12 SEER' },
        { value: '14', label: '14 SEER' },
      ],
      pageSingular: 'PAGINA',
      pagePlural: 'PAGINAS',
      fillableBadge: 'PDF RELLENABLE',
      downloadBtn: 'Descargar Rellenable',
      previewBtn: 'Vista Previa',
      catalog: {
        'proposal-quote': {
          title: 'Propuesta Bueno / Mejor / Optimo y Hoja de Reembolsos',
          subtitle:
            'Propuesta interactiva de 2 paginas precalculada con credito fiscal 25C del 30%, reembolsos OUC/Duke/KUA, ahorro kWh en Orlando y firma.',
          fieldsSummary: '28+ campos rellenables de texto, listas, casillas y firma',
        },
        'diagnostic-epa': {
          title: 'Reporte de Diagnostico de Campo y Cumplimiento EPA 2026',
          subtitle:
            'Hoja tecnica de 2 paginas con recalentamiento, subenfriamiento, delta-T, presion estatica, capacitor, revisiones A2L y bitacora EPA 608.',
          fieldsSummary: '32+ campos rellenables de telemetria, seguridad y EPA 608',
        },
        'equipment-passport': {
          title: 'Pasaporte de Salud del Equipo y Certificado de Garantia',
          subtitle:
            'Registro ejecutivo de 1 pagina con modelo/serie, medidas de filtro, enlace NFC, tabla de 5 visitas y cobertura de garantia.',
          fieldsSummary: '30+ campos rellenables de equipo, bitacora y garantia',
        },
        'comfort-club': {
          title: 'Acuerdo de Mantenimiento Preventivo Comfort Club',
          subtitle:
            'Inscripcion de 1 pagina y checklist de 12 puntos semestrales con programacion de filtros y prioridad en olas de calor.',
          fieldsSummary: '24+ campos rellenables de plan, checklist 12 puntos y firma',
        },
        'operator-playbook': {
          title: 'Guia de Lanzamiento y Configuracion para Operadores HVAC',
          subtitle:
            'Cuaderno de 2 paginas para Brand Studio, despacho Telnyx 24/7, Boveda Stripe, stickers NFC/QR y publicacion Google Play.',
          fieldsSummary: '26+ casillas de preparacion operativa y campos de estado',
        },
      },
    },
  },
  pt: {
    platformHero: {
      badge: 'hvac.unykorn.ai | Sistema Operacional HVAC Completo',
      title: 'Pare de Perder $4,200+ Toda Semana com Ligacoes Perdidas, Orcamentos no Papel e Despacho Lento.',
      subtitle:
        'Lance um sistema operacional HVAC completo com a sua marca: retorno automatico trilingue (EN/ES/PT) 24/7 para ligacoes perdidas, orcamentos Bom/Melhor/Ideal com 30% de Credito Fiscal Federal, tablet offline EPA 2026, passaportes NFC e app Google Play—sem taxas por tecnico.',
      ctaReserve: 'Reserve Seu Territorio em 60s',
      ctaTour: 'Testar Portais ao Vivo',
      ctaDownloadApp: 'Baixe o App Aqui',
      pillMissedCall: 'Captura 24/7 de Chamadas',
      pillZeroFees: 'Zero Taxas por Furgão',
      pillOwnKeys: 'Suas Chaves e Seu Banco',
      liveDeploymentTag: 'IMPLANTACAO AO VIVO: FLORIDA CENTRAL',
      openHomeownerDemo: 'Abrir Demo do Cliente',
      cards: [
        { title: 'Estudio de Marca', body: 'Troque nome, licenca e promos ao vivo em /admin.' },
        { title: 'Adesivos NFC + QR', body: 'Transforme cada unidade interna em link de despacho 1-toque.' },
        { title: 'PDFs Preenchiveis', body: '5 propostas AcroForm, logs EPA e contratos.' },
      ],
    },
    scene3d: {
      badge: 'NUCLEO HVAC 3D INTERATIVO LIQUID GLASS',
      title: 'Visualizador em Tempo Real de Fluxo Termico, Serpentina e Falhas',
      simBadge: 'Simulacao de Engenharia 3D Interativa',
      webglFallback:
        'Visualizacao WebGL indisponivel neste dispositivo; a telemetria tecnica continua ativa ao lado.',
      airflowBanner: 'RETORNO QUENTE -> INSUFLAMENTO FRIO',
      hudDeltaT: 'DELTA-T',
      hudStatic: 'ESTATICA',
      hudSuperheat: 'SUPERAQUEC.',
      hudSubcool: 'SUBRESFRIAM.',
      selectorPrompt: 'Selecione uma Condicao Real HVAC para Transformar o Nucleo 3D',
      modes: {
        inverter_cooling: {
          label: 'Resfriamento Inverter Velocidade Variavel 72F',
          shortLabel: 'Inverter 72F',
          statusTag: 'ESTADO OTIMO ESTAVEL',
          summary:
            'Modulacao continua em baixo estagio mantem 46% de umidade relativa interna com consumo minimo em Orlando.',
        },
        heatwave_98f: {
          label: 'Carga Maxima em Onda de Calor 98F em Orlando',
          shortLabel: 'Calor 98F',
          statusTag: 'PICO ESTAGIO 2 ATIVO',
          summary:
            'Alta pressao externa aciona RPM maximo do inverter e libera vagas prioritarias de emergencia automaticamente.',
        },
        coil_freeze: {
          label: 'Carga Baixa / Congelamento da Serpentina',
          shortLabel: 'Serpentina Congelada',
          statusTag: 'ALERTA DE FLUXO E CARGA',
          summary:
            'Filtro obstruido ou pouco fluido derruba a succao abaixo de 32F, formando gelo na serpentina e cortando o vento.',
        },
        drain_float_trip: {
          label: 'Dreno Entupido e Desarme da Boia SS2',
          shortLabel: 'Bloqueio Dreno',
          statusTag: 'CORTE DE SEGURANCA 24V',
          summary:
            'Algas da umidade da Florida entopem o PVC primario; a chave boia SS2 abre o sinal 24V evitando vazamento no teto.',
        },
        capacitor_stress: {
          label: 'Capacitor 45/5 uF Fraco / Sobrecarga de Partida',
          shortLabel: 'Falha Capacitor',
          statusTag: 'SOBRECORRENTE ELETRICA',
          summary:
            'Microfarads caem >6% abaixo da especificacao sob calor de 95F, desarmando o protetor termico do compressor.',
        },
        hurricane_surge: {
          label: 'Escudo contra Tempestades e Surtos Eletricos',
          shortLabel: 'Escudo Tempestade',
          statusTag: 'SURTO E FIXACAO ARMADOS',
          summary:
            'Protetor de surto dedicado absorve picos da rede enquanto fixadores do Codigo da Florida prendem a base elevada.',
          deltaT: 'Em Espera',
          superheat: 'Seguro',
          subcooling: 'Seguro',
        },
      },
    },
    downloadApp: {
      badgeDevices: 'App para iOS, Android e Desktop',
      badgeOffline: 'Pronto Offline no Sotao',
      platformSubtitle:
        'Instale o Sistema Operacional HVAC ao vivo no Android, iPhone, iPad ou computador aqui mesmo com um toque — e todo lancamento inclui pacote com sua marca pronto para publicacao na Google Play Store (TWA / Capacitor).',
      installBtn: 'Baixar e Instalar App Agora',
      installedBtn: 'App Instalado Neste Dispositivo',
      copyBtn: 'Copiar Link Direto do App',
      copiedBtn: 'Link Copiado',
      installingNotice: 'Instalando aplicativo no seu dispositivo...',
      installedNotice: 'Instalado com sucesso na tela inicial ou area de trabalho.',
      dismissedNotice:
        'Aviso fechado — use o passo a passo rapido ou o QR code no celular abaixo quando quiser.',
      iosFocusNotice:
        'No iPhone/iPad: toque em Compartilhar no Safari -> "Adicionar a Tela de Inicio" abaixo, ou escaneie o QR code.',
      defaultFocusNotice:
        'Siga o guia rapido de 2 passos destacado abaixo ou escaneie o QR code diretamente pela camera do celular.',
      directUrlPrefix: 'URL direta de instalacao:',
      osTabs: {
        android: {
          label: 'Android / Chrome',
          badge: 'Instalacao Nativa 1-Toque',
          steps: [
            'Toque em "Baixar e Instalar App Agora" acima (ou abra o menu do Chrome -> Instalar aplicativo).',
            'Confirme "Instalar" — o app vai para a tela inicial Android com modo offline no sotao e suporte Google Play TWA.',
          ],
        },
        ios: {
          label: 'iPhone e iPad',
          badge: 'Safari Adicionar a Tela',
          steps: [
            'Abra esta pagina no Safari e toque no icone Compartilhar na barra inferior ou superior.',
            'Role e toque em "Adicionar a Tela de Inicio", depois em "Adicionar" para abrir em tela cheia.',
          ],
        },
        desktop: {
          label: 'Windows e Mac',
          badge: 'App Independente no Computador',
          steps: [
            'Clique em "Baixar e Instalar App Agora" acima ou no icone de instalacao na barra do Chrome / Edge.',
            'Fixe na barra de tarefas do Windows ou Dock do Mac para abrir a central e PDFs com 1 clique.',
          ],
        },
      },
      playStoreTitle: 'Pronto para Google Play Store',
      playStoreBody:
        'Inclui wrapper Android TWA e Capacitor para empresas publicarem com conta propria na Google Play.',
      brandedTitle: 'Com a Marca de',
      brandedBodyText:
        'A mesma instalacao entrega triagem de clientes, checklist offline do tecnico e central de despacho.',
      qrTitle: 'ESCANEIE NO CELULAR',
      qrBadge: 'QR AO VIVO',
      qrGenerating: 'Gerando QR...',
      roles: {
        homeowner: {
          label: 'App do Cliente',
          note: 'Triagem sem ar frio em 60s, orcamento Bom/Melhor/Ideal, mapa ao vivo e Comfort Club.',
        },
        tech: {
          label: 'Tablet do Tecnico',
          note: 'Checklists offline no sotao, registro EPA 2026 A2L, superaquecimento/subresfriamento e falhas.',
        },
        admin: {
          label: 'Central Despacho',
          note: 'Painel do dono, mapa por ZIP, fila de aprovacao, Brand Studio e adesivos NFC/QR.',
        },
      },
      brandedBodyPrefix: 'Com a marca de',
    },
    roiCalculator: {
      badge: 'Calculadora Exata de Recuperacao de Receita',
      title: 'Quanto de Receita Sua Frota Esta Deixando na Mesa?',
      subtitle:
        'Ajuste sua quantidade real de veiculos e ligacoes perdidas por semana para calcular a recuperacao mensal e a economia sem taxas por usuario.',
      lockBtn: 'Garantir Territorio e Plano',
      vansLabel: 'Veiculos de Servico Ativos:',
      vansSuffix: 'Veiculos',
      missedCallsLabel: 'Ligacoes Perdidas / Caixa Postal por Semana:',
      missedCallsSuffix: 'chamadas/sem',
      avgRepairLabel: 'Ticket Medio de Reparo:',
      avgReplaceLabel: 'Ticket Medio de Troca Alta Eficiencia:',
      planLabel: 'Plano Selecionado do Sistema',
      planOptions: {
        growth: 'Filial Crescimento ($299/mes fixo)',
        fleet: 'Frota Regional OS ($599/mes fixo)',
        enterprise: 'Empresa Multi-Mercado ($1,299/mes fixo)',
      },
      annualLiftLabel: 'Ganho Anual Projetado e Economia em Software',
      paybackPrefix: 'Retorno Est.:',
      daySingular: 'Dia',
      dayPlural: 'Dias',
      perYearSuffix: '/ ano',
      monthlyPrefix: 'Total mensal:',
      monthlyVs: 'vs.',
      monthlySuffix: 'mensalidade fixa da plataforma.',
      missedCallCardTitle: 'Recuperacao de Chamadas (35%)',
      missedCallCardBody:
        'SMS instantaneo EN/ES/PT via Telnyx garante o cliente antes que ele ligue para o concorrente.',
      replacementCardTitle: 'Aumento em Trocas Fechadas',
      replacementCardBody:
        'Propostas Bom/Melhor/Ideal lado a lado com credito fiscal de 30% e retorno em kWh.',
      crmSavingsCardTitle: 'Economia vs. CRMs Tradicionais de $350/Veiculo',
      crmSavingsSuffix: '/mes economizados',
      disclaimer:
        'Projecao aritmetica exata com base nos dados acima; os resultados reais variam por volume, taxa de conversao e sazonalidade.',
    },
    lifecycle: {
      badge: 'Ciclo de Vida Real HVAC na Florida Central',
      title: 'Tudo o que Um Sistema HVAC Enfrenta — Resolvido em Um So Lugar',
      subtitle:
        'Escolha abaixo qualquer falha real, conformidade EPA 2026, tempestade com raios ou marco de manutencao em 10 anos.',
      tabs: {
        all: 'Todos os 8 Cenarios',
        emergency: 'Falhas de Emergencia',
        technical: 'EPA e Tecnico',
        longevity: 'Tempestade e Durabilidade',
      },
      stagePrefix: 'ETAPA',
      categories: {
        emergency: 'EMERGENCIA',
        technical: 'TECNICO',
        longevity: 'LONGEVIDADE',
      },
      activeBriefing: 'PAINEL ATIVO',
      inspectStage: 'Ver Etapa',
      briefingSuffix: 'RESUMO',
      symptomLabel: 'Sintoma do Cliente',
      techSpecLabel: 'Padrao Tecnico Master',
      osFlowLabel: 'Fluxo Automatizado do Sistema',
      stages: {
        'heatwave-capacitor': {
          title: 'Onda de Calor 98F e Falha de Capacitor / Contatora',
          subtitle: 'Ventilador externo para ou compressor faz zumbido nos horarios de pico',
          homeownerSymptom: 'Temperatura interna passa de 84F enquanto a condensadora fica silenciosa.',
          techTargetSpec: 'Testar capacitor 45/5 uF dentro de 6%, inspecionar contatora e corrente RLA.',
          osWorkflow: 'Triagem 60s -> Despacho Prioritario -> Orcamento Bom/Melhor/Ideal',
          ctaLabel: 'Iniciar Triagem Sem Frio (60s)',
        },
        'condensate-float-trip': {
          title: 'Dreno de Condensado Entupido e Boia SS2',
          subtitle: 'Termostato apagado ou agua vazando perto do armario interno',
          homeownerSymptom: 'Termostato apaga de repente ou sensor de bandeja desliga o sistema.',
          techTargetSpec: 'Desentupir linha PVC a vacuo, testar sinal 24V da boia e aplicar pastilha.',
          osWorkflow: 'Seletor (Vazamento / Tela Apagada) -> Alerta Tecnico -> Log Verificado',
          ctaLabel: 'Abrir Chamado Vazamento / Tela',
        },
        'frozen-evaporator-coil': {
          title: 'Serpentina Congelada e Pressao Estatica Alta',
          subtitle: 'Gelo na linha de succao e fluxo fraco de ar morno nas grelhas',
          homeownerSymptom: 'Vento quase some e forma gelo nos tubos internos de cobre.',
          techTargetSpec: 'Ajustar pressao estatica < 0.60 IWC, limpar rotor e confirmar delta-T 18-22F.',
          osWorkflow: 'Assistente Codigos OEM -> Log Offline Sotao -> PDF Diagnostico',
          ctaLabel: 'Abrir Diagnostico de Campo',
        },
        'epa-2026-refrigerant': {
          title: 'Transicao EPA 2026 R-410A para R-454B / R-32 A2L',
          subtitle: 'Recolhimento EPA 608, ajuste fino e sensores de deteccao A2L',
          homeownerSymptom: 'Ar morno ou ventilador continuo por deteccao de sensor A2L.',
          techTargetSpec: 'Subresfriamento 10-12F (TXV), registrar serie do cilindro e placa RDS.',
          osWorkflow: 'Log Digital EPA 2026 -> Registro Verificado -> PDF Conformidade EPA',
          ctaLabel: 'Baixar PDF EPA Preenchivel',
        },
        'lightning-hurricane-protection': {
          title: 'Raios na Florida e Base Homologada contra Furacoes',
          subtitle: 'Protegendo placas inverter contra surtos eletricos e fixacao mecanica',
          homeownerSymptom: 'Queda de energia desarma disjuntor ou queima placa inverter.',
          techTargetSpec: 'Supressor de surto dedicado + base elevada de concreto e suportes oficiais.',
          osWorkflow: 'Motor NOAA KMCO -> Alerta no Topo -> Aviso Comfort Club',
          ctaLabel: 'Ver Padroes para Tempestade',
        },
        'inverter-humidity-control': {
          title: 'Controle de Umidade Inverter (46% UR)',
          subtitle: 'Acabando com ar abafado a 74F causado por maquinas comuns superdimensionadas',
          homeownerSymptom: 'Imovel parece umido ou com cheiro pesado mesmo com termostato em 72F.',
          techTargetSpec: 'Modulacao continua 35-100% com 18.5 SEER2 para remocao latente de umidade.',
          osWorkflow: 'Credito 25C 30% + Descontos OUC/Duke/KUA + Calculo ROI 3,360-CDD',
          ctaLabel: 'Calcular ROI Inverter',
        },
        'copper-brazing-ductwork': {
          title: 'Brasagem com Nitrogenio e Vedacao de Dutos no Sotao',
          subtitle: 'Evitando carepa no cobre, vazamentos no plenum e calor de 130F do sotao',
          homeownerSymptom: 'Quartos do fundo ficam 6 graus mais quentes que a sala central.',
          techTargetSpec: 'Transicoes vedadas com mastic, dutos R-8 isolados e vazao CFM balanceada.',
          osWorkflow: 'Auditoria Manual J e Estatica -> Proposta Completa -> PDF Preenchido',
          ctaLabel: 'Ver Conta Reparar vs. Trocar',
        },
        'nfc-passport-comfort-club': {
          title: 'Passaporte do Equipamento 10 Anos e Comfort Club',
          subtitle: 'Adesivos NFC na unidade interna e revisoes preventivas a cada 6 meses',
          homeownerSymptom: 'Esquecer medida do filtro, prazo de garantia ou historico na venda.',
          techTargetSpec: 'Checagem semestral de carga e capacitor + alertas automaticos de filtro.',
          osWorkflow: 'Adesivo NFC / QR (/tap/unit/:id) -> PDF Passaporte -> Revisao Automatica',
          ctaLabel: 'Ver Passaporte NFC',
        },
      },
    },
    liveTour: {
      badge: 'Zero Promessas — Tudo Funciona ao Vivo Dentro Deste Sistema',
      title: 'Teste Todos os Modulos de Producao Antes de Assinar',
      subtitle:
        'Clique em qualquer cartao abaixo para explorar o portal do cliente, tablet do tecnico, central, NFC ou PDFs preenchiveis.',
      modules: [
        {
          href: '/?view=homeowner',
          title: 'Triagem Sem Frio 60s e Motor de Orcamentos',
          badge: 'PORTAL CLIENTE',
          cta: 'Testar Fluxo do Cliente',
          summary:
            'Triagem EN/ES/PT, foto da etiqueta, orcamento Bom/Melhor/Ideal com credito de 30%, descontos da concessionaria e mapa ao vivo.',
        },
        {
          href: '/tech',
          title: 'Tablet Offline do Tecnico e EPA 2026 A2L',
          badge: 'MODO TECNICO',
          cta: 'Abrir Tablet do Tecnico',
          summary:
            'Roteamento GPS com botoes grandes, checklist tecnico, registro R-454B/R-32 offline com IndexedDB e assistente OEM de falhas.',
        },
        {
          href: '/admin',
          title: 'Painel do Dono, Estudio de Marca e Cofre API',
          badge: 'CENTRAL DE MANDO',
          cta: 'Inspecionar Central do Dono',
          summary:
            'Troque marca e licenca em 30s, conecte chaves Telnyx/Stripe/Mapas criptografadas AES-256-GCM, veja demanda por ZIP e aprove envios.',
        },
        {
          href: '/tap/unit/UNIT-CLIMATE-01',
          title: 'Adesivos Fisicos NFC e QR na Unidade Interna',
          badge: 'NFC 1-TOQUE',
          cta: 'Ver Passaporte do Equipamento',
          summary:
            'Clientes aproximam o celular para ver medida do filtro e chamar socorro em 1 toque; tecnicos acessam todo o historico de reparos.',
        },
        {
          href: '/downloads',
          title: '5 PDFs Executivos AcroForm Preenchiveis',
          badge: 'SUITE PDF',
          cta: 'Abrir Central de PDFs',
          summary:
            'Baixe ou preencha Propostas, Relatorios EPA 2026, Passaportes de Equipamento, Contratos Comfort Club e Manuais do Operador.',
        },
      ],
    },
    pricing: {
      comparisonTitle: 'Por Que Donos de HVAC Trocam Sistemas Caros por Assento em Um Fim de Semana',
      colCapability: 'Recurso',
      colLegacy: 'Ferramentas Tradicionais',
      colHvacOs: 'Sistema hvac.unykorn.ai',
      comparisonRows: [
        {
          capability: 'Modelo de Preco',
          legacy: '$300-$450 por tecnico/mes + modulos extras',
          hvacOs: 'Valor fixo por filial — zero cobranca por tecnico adicional',
        },
        {
          capability: 'Ligacoes Perdidas e Plantao',
          legacy: 'Caixa postal ou call center terceirizado caro',
          hvacOs: 'Triagem Voz/SMS Telnyx 24/7 + retorno EN/ES/PT imediato',
        },
        {
          capability: 'Etiquetas e Chamados Repetidos',
          legacy: 'Adesivos de papel que desbotam na umidade',
          hvacOs: 'Passaportes digitais NFC + QR fixados em cada unidade',
        },
        {
          capability: 'EPA 2026 A2L e Propostas',
          legacy: 'Calculadoras manuais e orcamentos sem padrao',
          hvacOs: 'Calculo exato de Credito 30% + Descontos + PDFs AcroForm',
        },
        {
          capability: 'SEO Local e Buscas por IA',
          legacy: 'Exige agencia separada de $2,000/mes',
          hvacOs: 'Paginas locais JSON-LD, llms.txt e APIs de agendamento nativas',
        },
        {
          capability: 'Controle de Dados e Envios',
          legacy: 'Aprisionamento de dados e disparos sem filtro',
          hvacOs: 'Seu proprio PostgreSQL + cofre API criptografado + fila de aprovacao',
        },
      ],
      pricingBadge: 'Licenca Fixa por Filial | Traga Suas Proprias Chaves API | Sem Fidelidade',
      pricingTitle: 'Escolha Seu Plano de Frota e Reserve Seu Territorio',
      selectedBadge: 'SELECIONADO',
      perMonth: '/ mes',
      selectedContinueBtn: 'Selecionado — Ir para Reserva de Territorio',
      selectPlanPrefix: 'Selecionar',
      plans: {
        growth: {
          name: 'Filial Crescimento',
          badge: 'INICIO E CRESCIMENTO',
          tagline: 'Para operacoes de 1-3 veiculos saindo de planilhas e ligacoes perdidas.',
          includedVansLabel: 'Ate 3 Veiculos (Valor Fixo)',
          features: [
            'Triagem trilingue EN / ES / PT e rastreador ao vivo com sua marca',
            'Opcoes Bom / Melhor / Ideal + motor de credito 30% e descontos',
            'Tablet de campo com log offline EPA 2026 e delta-T',
            'Retorno automatico Telnyx 24/7 com fila de aprovacao do dono',
            '25 adesivos iniciais NFC Passaporte de Equipamento + folha QR',
          ],
        },
        fleet: {
          name: 'Frota Regional OS',
          badge: 'MAIS POPULAR',
          tagline: 'Para frotas de 4-15 veiculos escalando vendas de troca completa.',
          includedVansLabel: 'Ate 15 Veiculos (Zero Taxas por Tecnico)',
          features: [
            'Tudo do plano anterior + despacho multifrota e mapa por ZIP',
            'Banner ao vivo NOAA de calor e tempestades com avisos preparados',
            'Paginas locais SEO / GEO / AEO + APIs de reserva para assistentes IA',
            'Suite de PDFs AcroForm preenchiveis com sua marca propria',
            '100 passaportes NFC, etiquetas de frota e campanhas promocionais',
          ],
        },
        enterprise: {
          name: 'Empresa Multi-Mercado',
          badge: 'ESCALA COMPLETA',
          tagline: 'Para operadores com 16+ veiculos lancando app proprio na Google Play.',
          includedVansLabel: 'Veiculos Ilimitados e Varios Condados',
          features: [
            'Tudo do plano anterior + dominio dedicado e app 100% white-label',
            'Pacote Google Play Store (TWA + Capacitor) na sua conta de publicador',
            'Agentes trilingues de prova visual e avaliacoes no Google',
            'Cofre API criptografado para Stripe, financiamento, Meta, Mapas e IA',
            'Implantacao prioritaria, PostgreSQL dedicado e 500 etiquetas NFC',
          ],
        },
      },
    },
    signup: {
      badge: 'Reserva de Lancamento em 60 Segundos',
      title: 'Garanta Seu Territorio Metro e Plataforma Marca Propria',
      subtitle:
        'Reserve sua instancia (`suaempresa.unykorn.ai` ou dominio proprio), pacote inicial de adesivos NFC e numero local Telnyx 24/7.',
      summaryTierLabel: 'Plano Escolhido',
      summaryFleetLabel: 'Tamanho da Frota',
      summaryAnnualLiftLabel: 'Ganho Anual Projetado',
      vansSuffix: 'Veiculos',
      perMonth: '/mes',
      perYear: '/ano',
      guarantee:
        'Zero spam e zero surpresas por usuario. Nosso especialista analisa sua reserva e envia o link do Brand Studio e Cofre API.',
      companyLabel: 'Nome da Empresa HVAC',
      companyPlaceholder: 'Sunshine State Air & Heat LLC',
      ownerLabel: 'Nome Completo do Dono / Diretor',
      ownerPlaceholder: 'Jordan Ramirez',
      emailLabel: 'E-mail Comercial',
      emailPlaceholder: 'jordan@sunshinestatehvac.com',
      phoneLabel: 'Celular / Telefone de Despacho',
      phonePlaceholder: '+14075550175',
      metroLabel: 'Regiao Metropolitana / Territorio',
      zipLabel: 'CEP / ZIP Principal',
      softwareLabel: 'Software Atual de Despacho / CRM',
      softwareOptions: [
        { value: 'ServiceTitan', label: 'ServiceTitan' },
        { value: 'Housecall Pro', label: 'Housecall Pro' },
        { value: 'Jobber / Workiz', label: 'Jobber / Workiz' },
        { value: 'Spreadsheets / Paper', label: 'Planilhas / Papel' },
        { value: 'New Launch', label: 'Nova Filial HVAC' },
      ],
      checkTelnyx: 'Numero Local Telnyx 24/7',
      checkNfc: 'Kit Inicial Adesivos NFC',
      checkPlayStore: 'App Android Google Play',
      notesPlaceholder: 'Notas opcionais (ex. data desejada, condados, idiomas)',
      submitBtn: 'Reservar Territorio e Gerar Playbook de Lancamento',
      submittingBtn: 'Reservando Sua Filial...',
      errorFallback: 'Nao foi possivel concluir a reserva',
      successHeading: 'Territorio Reservado:',
      recordLabel: 'Registro:',
      queueLabel: 'ID na fila de aprovacao:',
      downloadPlaybookBtn: 'Baixar Seu Playbook PDF com Sua Marca',
    },
    gallery: {
      badge: 'Maestria Mecanica na Florida Central',
      title: 'Projetado para Mais de 3,300 Horas de Refrigeracao por Ano',
      pdfCenterBtn: 'Abrir Central de PDFs Preenchiveis',
      items: [
        {
          src: '/images/photos/carrier-heat-pump.jpg',
          title: 'Condensadora Inverter Alta Eficiencia',
          tag: 'BASE FURACAO + TUBULACAO LIMPA',
          caption:
            'Bomba de calor externa de velocidade variavel instalada sobre base elevada antivibracao.',
        },
        {
          src: '/images/photos/refrigerant-gauge-check.jpg',
          title: 'Manifold Digital e Precisao EPA 608',
          tag: 'SUBRESFRIAMENTO R-454B / R-410A',
          caption:
            'Afericao digital de superaquecimento, subresfriamento e registro EPA 2026.',
        },
        {
          src: '/images/photos/copper-refrigerant-piping.jpg',
          title: 'Tubulacao de Cobre e Plenum Vedado',
          tag: 'BRASAGEM COM NITROGENIO',
          caption:
            'Fabricacao limpa de linhas frigorigenas e transicoes metalicas vedadas.',
        },
        {
          src: '/images/photos/florida-storm-surge.jpg',
          title: 'Escudo contra Raios e Surtos da Florida',
          tag: 'PRONTO PARA ALERTAS NOAA',
          caption:
            'Supressores dedicados e fixacao homologada contra ventos fortes e descargas eletricas.',
        },
        {
          src: '/images/photos/smart-thermostat-live.jpg',
          title: 'Controle Preciso de Conforto e Umidade',
          tag: 'AJUSTE 46% UR',
          caption:
            'Comissionamento multiestagio ajustado para a alta umidade do verao de Orlando.',
        },
        {
          src: '/images/photos/ductwork-precision.jpg',
          title: 'Dutos Metalicos e Plenums Vedados',
          tag: 'BALANCEAMENTO DE PRESSAO ESTATICA',
          caption:
            'Rede de dutos isolada e vedada eliminando perda termica no sotao.',
        },
        {
          src: '/images/photos/hvac-field-service.jpg',
          title: 'Diagnostico de Serpentina V e Fluxo',
          tag: 'ALVO DELTA-T 18-22F',
          caption:
            'Inspecao completa da serpentina, pressao estatica e chave de seguranca do dreno.',
        },
        {
          src: '/images/photos/inverter-heat-pump-closeup.jpg',
          title: 'Condensadora Inverter Descarga Lateral',
          tag: '18.5 SEER2 COMPACTA',
          caption:
            'Unidade ultrassilenciosa ideal para corredores estreitos em Winter Park e Lake Nona.',
        },
      ],
    },
    serviceAreas: {
      badge: 'Condados de Orange, Osceola e Seminole',
      title: 'Guias Locais de Climatizacao na Florida Central',
      guideA2lBtn: 'Guia Refrigerante A2L 2026',
      guideRepairBtn: 'Reparar vs. Trocar',
      countySuffix: 'Condado',
      summaries: {
        'lake-nona':
          'Despacho de emergencia na mesma hora e instalacoes inverter 18+ SEER2 em Laureate Park, Eagle Creek e NorthLake Park.',
        'st-cloud':
          '20 anos atendendo St. Cloud, Narcoossee e Harmony com diagnostico honesto, chaves de dreno e trocas R-454B.',
        kissimmee:
          'Reparo trilingue EN/ES/PT, descontos KUA e protecao preventiva Comfort Club para residencias e casas de temporada.',
        'winter-park':
          'Bombas de calor inverter silenciosas, plenums sob medida e modernizacao de closets de ar em Winter Park e Maitland.',
        'dr-phillips':
          'Balanceamento de dutos multizona, desumidificacao integral e atendimento no mesmo dia em Bay Hill e Windermere.',
        sanford:
          'Diagnostico mecanico licenciado no condado Seminole, descontos Duke Energy e protecao contra tempestades.',
        'hunters-creek':
          'Reparo rapido, vedacao de dutos com mastic e trocas com desconto OUC em Hunters Creek e Southchase.',
        'greater-orlando':
          'Plantao 24/7 nos condados de Orange, Osceola e Seminole com mais de 20 anos de excelencia mecanica.',
      },
    },
    downloadsHub: {
      badge: 'Suite Interativa de Documentos AcroForm',
      title: 'PDFs Executivos Preenchiveis e Planilhas HVAC',
      subtitleBeforeBrand:
        'Cada documento abaixo traz campos interativos, listas, caixas de selecao e assinaturas editaveis no Adobe Acrobat, Chrome, Edge, Preview e celulares — personalizados para',
      subtitleAfterLicense: '',
      downloadAppBtn: 'Baixe o App Movel e Desktop Aqui',
      prefillTitle: 'Parametros Opcionais de Pre-Preenchimento ao Vivo (Aplicados Abaixo)',
      homeownerLabel: 'Nome do Cliente',
      homeownerPlaceholder: 'Opcional (deixe vazio para formulario em branco)',
      cityLabel: 'Cidade / Bairro',
      tonnageLabel: 'Capacidade (Toneladas)',
      seerLabel: 'SEER Atual',
      utilityLabel: 'Concessionaria',
      tonnageOptions: [
        { value: '25', label: '2.5 Ton' },
        { value: '30', label: '3.0 Ton' },
        { value: '35', label: '3.5 Ton' },
        { value: '40', label: '4.0 Ton' },
        { value: '50', label: '5.0 Ton' },
      ],
      seerOptions: [
        { value: '10', label: '10 SEER' },
        { value: '12', label: '12 SEER' },
        { value: '14', label: '14 SEER' },
      ],
      pageSingular: 'PAGINA',
      pagePlural: 'PAGINAS',
      fillableBadge: 'PDF PREENCHIVEL',
      downloadBtn: 'Baixar Preenchivel',
      previewBtn: 'Visualizar',
      catalog: {
        'proposal-quote': {
          title: 'Proposta Bom / Melhor / Ideal e Planilha de Descontos',
          subtitle:
            'Proposta interativa de 2 paginas pre-calculada com credito federal 25C de 30%, descontos OUC/Duke/KUA, economia em kWh e assinatura.',
          fieldsSummary: '28+ campos preenchiveis de texto, listas, selecao e assinatura',
        },
        'diagnostic-epa': {
          title: 'Relatorio Tecnico de Campo e Conformidade EPA 2026',
          subtitle:
            'Ficha tecnica de 2 paginas cobrindo superaquecimento, subresfriamento, delta-T, estatica, capacitor, checagem A2L e EPA 608.',
          fieldsSummary: '32+ campos preenchiveis de telemetria, seguranca e EPA 608',
        },
        'equipment-passport': {
          title: 'Passaporte de Saude do Equipamento e Garantia',
          subtitle:
            'Registro executivo de 1 pagina com modelo/serie, medidas do filtro, URL NFC, tabela de 5 visitas e cobertura.',
          fieldsSummary: '30+ campos preenchiveis de especificacao, historico e garantia',
        },
        'comfort-club': {
          title: 'Contrato de Manutencao Preventiva Comfort Club',
          subtitle:
            'Adesao em 1 pagina e checklist semestral de 12 pontos com agendamento de filtros e atendimento prioritario no verao.',
          fieldsSummary: '24+ campos preenchiveis de plano, checklist 12 pontos e autorizacao',
        },
        'operator-playbook': {
          title: 'Playbook de Lancamento e Checklist do Operador HVAC',
          subtitle:
            'Manual pratico de 2 paginas para Brand Studio, despacho Telnyx 24/7, Cofre Stripe, adesivos NFC/QR e publicacao Google Play.',
          fieldsSummary: '26+ caixas preenchiveis de prontidao operacional e status',
        },
      },
    },
  },
};

export function getSiteCopy(lang: UiLang): SiteCopy {
  return SITE_COPY[lang] ?? SITE_COPY.en;
}

export function getLocalizedSimulationModes(lang: UiLang): HvacSimModeSpec[] {
  const copy = getSiteCopy(lang).scene3d.modes;
  return HVAC_SIMULATION_MODES.map((mode) => {
    const localized = copy[mode.id];
    return {
      ...mode,
      label: localized.label,
      shortLabel: localized.shortLabel,
      statusTag: localized.statusTag,
      summary: localized.summary,
      deltaT: localized.deltaT ?? mode.deltaT,
      superheat: localized.superheat ?? mode.superheat,
      subcooling: localized.subcooling ?? mode.subcooling,
    };
  });
}

export function getLocalizedLifecycleScenarios(lang: UiLang): HvacLifecycleStage[] {
  const copy = getSiteCopy(lang).lifecycle.stages;
  return HVAC_LIFECYCLE_SCENARIOS.map((stage) => {
    const localized = copy[stage.id];
    if (!localized) return stage;
    return {
      ...stage,
      title: localized.title,
      subtitle: localized.subtitle,
      homeownerSymptom: localized.homeownerSymptom,
      techTargetSpec: localized.techTargetSpec,
      osWorkflow: localized.osWorkflow,
      ctaLabel: localized.ctaLabel,
    };
  });
}
