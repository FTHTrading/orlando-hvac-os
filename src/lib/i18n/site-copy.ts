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
            'Big-button GPS dispatch, superheat/subcooling/delta-T checklist, R-454B/R-32 EPA 608 logging with offline attic sync, and OEM fault lookup.',
        },
        {
          href: '/admin',
          title: 'Owner Desk, Brand Studio & API Vault',
          badge: 'COMMAND CENTER',
          cta: 'Inspect Owner Command Desk',
          summary:
            'Rebrand company name & license in 30 seconds, plug in Telnyx/Stripe/Maps keys via encrypted API Vault, monitor ZIP demand, and control the Hold Approval Queue.',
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
          hvacOs: 'Dedicated owned database + encrypted API Vault + Owner Approval Queue',
        },
        {
          capability: 'Accounting & Bookkeeping Sync',
          legacy: 'Manual batch exports or pricey add-on connectors',
          hvacOs: 'Two-way QuickBooks Online sync (invoices, payments, tax & job costing)',
        },
        {
          capability: 'Replacement Consumer Financing',
          legacy: 'Separate tab or manual paper credit applications',
          hvacOs: 'GoodLeap, Synchrony HOME & GreenSky monthly plans inside Good/Better/Best quotes',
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
            'Two-way QuickBooks Online accounting sync + GoodLeap / Synchrony / GreenSky quote options',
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
            'Encrypted API Vault for QuickBooks, GoodLeap, Synchrony, GreenSky, Stripe & Meta',
            'Priority Onboarding, Dedicated Owned Database & 500 NFC Tags',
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
      phonePlaceholder: '(407) XXX-XXXX',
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
        'Lanza un sistema operativo HVAC completo bajo tu propia marca: respuesta automática trilingüe (EN/ES/PT) 24/7 a llamadas perdidas, cotizaciones Bueno/Mejor/Óptimo con 30% de Crédito Fiscal Federal y financiamiento GoodLeap/Synchrony/GreenSky, sincronización QuickBooks Online, tabletas offline EPA 2026 y pasaportes NFC—sin cobros por técnico.',
      ctaReserve: 'Reserva Tu Territorio en 60s',
      ctaTour: 'Probar Portales en Vivo',
      ctaDownloadApp: 'Descarga la App Aquí',
      pillMissedCall: 'Captura 24/7 de Llamadas',
      pillZeroFees: 'Cero Tarifas por Camioneta',
      pillOwnKeys: 'Tus Claves y Tu Base de Datos',
      liveDeploymentTag: 'IMPLEMENTACIÓN EN VIVO: FLORIDA CENTRAL',
      openHomeownerDemo: 'Abrir Demo para Propietario',
      cards: [
        { title: 'Estudio de Marca', body: 'Cambia nombre, licencia y promos en vivo desde /admin.' },
        { title: 'Stickers NFC + QR', body: 'Convierte cada manejadora en enlace de despacho en 1 toque.' },
        { title: 'PDFs Rellenables', body: '5 propuestas AcroForm, bitácoras EPA y acuerdos.' },
      ],
    },
    scene3d: {
      badge: 'NÚCLEO HVAC 3D INTERACTIVO LIQUID GLASS',
      title: 'Visualizador en Vivo de Flujo Térmico, Serpentín y Fallas',
      simBadge: 'Simulación de Ingeniería 3D Interactiva',
      webglFallback:
        'Vista WebGL no disponible en este dispositivo; las especificaciones de telemetría siguen activas a la derecha.',
      airflowBanner: 'RETORNO CÁLIDO -> SUMINISTRO FRÍO',
      hudDeltaT: 'DELTA-T',
      hudStatic: 'ESTÁTICA',
      hudSuperheat: 'RECALENT.',
      hudSubcool: 'SUBENFRIAM.',
      selectorPrompt: 'Selecciona una Condición Real HVAC para Transformar el Núcleo 3D',
      modes: {
        inverter_cooling: {
          label: 'Enfriamiento Inverter Velocidad Variable 72F',
          shortLabel: 'Inverter 72F',
          statusTag: 'ESTADO ÓPTIMO ESTABLE',
          summary:
            'La modulación continua en baja etapa mantiene 46% de humedad interior reduciendo al mínimo el consumo eléctrico en Orlando.',
        },
        heatwave_98f: {
          label: 'Carga Pico por Ola de Calor 98F en Orlando',
          shortLabel: 'Calor 98F',
          statusTag: 'ENFRIAMIENTO PICO ETAPA 2',
          summary:
            'La alta presión de condensación activa RPM máximas del inverter y habilita turnos prioritarios de emergencia.',
        },
        coil_freeze: {
          label: 'Bajo Refrigerante / Congelamiento de Evaporador',
          shortLabel: 'Serpentín Congelado',
          statusTag: 'ALERTA DE FLUJO Y CARGA',
          summary:
            'Un filtro obstruido o falta de refrigerante baja la succión por debajo de 32F, congelando el serpentín y cortando el flujo de aire.',
        },
        drain_float_trip: {
          label: 'Drenaje de Condensado Tapado y Corte SS2',
          shortLabel: 'Corte de Drenaje',
          statusTag: 'APAGADO DE SEGURIDAD 24V',
          summary:
            'Las algas por humedad de Florida tapan el PVC primario; el flotador SS2 abre el circuito R/Y de 24V para evitar daños en techos.',
        },
        capacitor_stress: {
          label: 'Capacitor 45/5 µF Débil / Sobrecarga de Arranque',
          shortLabel: 'Falla de Capacitor',
          statusTag: 'SOBRECONSUMO ELÉCTRICO',
          summary:
            'Los microfaradios caen >6% bajo calor de 95F, disparando la protección térmica del compresor hasta su reemplazo.',
        },
        hurricane_surge: {
          label: 'Escudo contra Tormentas y Picos Eléctricos',
          shortLabel: 'Escudo Tormenta',
          statusTag: 'PROTECCIÓN Y ANCLAJE ACTIVOS',
          summary:
            'El supresor dedicado absorbe picos de voltaje mientras los anclajes aprobados por el Código de Florida aseguran la unidad.',
          deltaT: 'En Espera',
          superheat: 'Seguro',
          subcooling: 'Seguro',
        },
      },
    },
    downloadApp: {
      badgeDevices: 'App para iOS, Android y Escritorio',
      badgeOffline: 'Lista Sin Señal en Áticos',
      platformSubtitle:
        'Instala el Sistema Operativo HVAC en vivo en Android, iPhone, iPad o computadora aquí mismo con un toque — y cada lanzamiento para contratistas incluye el paquete de marca para Google Play Store (TWA / Capacitor).',
      installBtn: 'Descargar e Instalar App Ahora',
      installedBtn: 'App Instalada en Este Dispositivo',
      copyBtn: 'Copiar Enlace Directo',
      copiedBtn: 'Enlace Copiado',
      installingNotice: 'Instalando la aplicación en tu dispositivo...',
      installedNotice: 'Instalada correctamente en la pantalla de inicio o escritorio.',
      dismissedNotice:
        'Aviso cerrado — usa los pasos rápidos o el código QR del teléfono abajo cuando quieras.',
      iosFocusNotice:
        'En iPhone/iPad: toca Compartir en Safari -> "Agregar a inicio" abajo, o escanea el código QR desde cualquier celular.',
      defaultFocusNotice:
        'Sigue la guía rápida de 2 pasos resaltada abajo o escanea el código QR directo con la cámara de tu teléfono.',
      directUrlPrefix: 'URL directa de instalación:',
      osTabs: {
        android: {
          label: 'Android / Chrome',
          badge: 'Instalación Nativa en 1 Toque',
          steps: [
            'Toca "Descargar e Instalar App Ahora" arriba (o abre el menú de Chrome -> Instalar app).',
            'Confirma "Instalar" — la app queda en tu pantalla de inicio Android con sincronización offline en áticos y soporte Google Play TWA.',
          ],
        },
        ios: {
          label: 'iPhone y iPad',
          badge: 'Safari Agregar a Inicio',
          steps: [
            'Abre esta página en Safari y toca el ícono Compartir en la barra inferior o superior.',
            'Desliza hacia abajo y toca "Agregar a pantalla de inicio", luego confirma en "Agregar" para abrir en pantalla completa.',
          ],
        },
        desktop: {
          label: 'Windows y Mac',
          badge: 'App Independiente de Escritorio',
          steps: [
            'Haz clic en "Descargar e Instalar App Ahora" arriba o en el ícono de instalación en la barra de Chrome / Edge.',
            'Fíjala en tu barra de tareas de Windows o Dock de Mac para abrir despacho y PDFs en un clic.',
          ],
        },
      },
      playStoreTitle: 'Lista para Google Play Store',
      playStoreBody:
        'Incluye empaquetado Android TWA y Capacitor para contratistas que publican bajo su propia cuenta de Google Play.',
      brandedTitle: 'Con Marca de',
      brandedBodyText:
        'Una sola instalación ofrece triaje para propietarios, bitácora offline de técnicos y panel de despacho.',
      qrTitle: 'ESCANEA EN TU TELÉFONO',
      qrBadge: 'QR EN VIVO',
      qrGenerating: 'Generando QR...',
      roles: {
        homeowner: {
          label: 'App Propietario',
          note: 'Triaje sin aire en 60s, opciones Bueno/Mejor/Óptimo, rastreo en vivo y Comfort Club.',
        },
        tech: {
          label: 'Tableta Técnico',
          note: 'Checklists sin señal en áticos, registro EPA 2026 A2L, recalentamiento/subenfriamiento y fallas.',
        },
        admin: {
          label: 'Central Despacho',
          note: 'Tablero del dueño, demanda por ZIP, cola de aprobaciones, Brand Studio y stickers NFC/QR.',
        },
      },
      brandedBodyPrefix: 'Con marca de',
    },
    roiCalculator: {
      badge: 'Calculadora Exacta de Recuperación de Ingresos',
      title: '¿Cuántos Ingresos Está Dejando Tu Flota Sobre la Mesa?',
      subtitle:
        'Ajusta tu número real de camionetas y llamadas perdidas semanales para proyectar recuperación mensual y ahorro frente a licencias por asiento.',
      lockBtn: 'Apartar Territorio y Plan',
      vansLabel: 'Camionetas de Servicio Activas:',
      vansSuffix: 'Camionetas',
      missedCallsLabel: 'Llamadas Perdidas / Buzón Fuera de Horario por Semana:',
      missedCallsSuffix: 'llamadas/sem',
      avgRepairLabel: 'Ticket Promedio de Reparación:',
      avgReplaceLabel: 'Ticket Promedio de Reemplazo Alta Eficiencia:',
      planLabel: 'Plan del Sistema Seleccionado',
      planOptions: {
        growth: 'Sucursal Crecimiento ($299/mes fijo)',
        fleet: 'Flota Regional OS ($599/mes fijo)',
        enterprise: 'Empresa Multi-Mercado ($1,299/mes fijo)',
      },
      annualLiftLabel: 'Incremento Anual Proyectado y Ahorro en Software',
      paybackPrefix: 'Retorno Est.:',
      daySingular: 'Día',
      dayPlural: 'Días',
      perYearSuffix: '/ año',
      monthlyPrefix: 'Total mensual:',
      monthlyVs: 'vs.',
      monthlySuffix: 'tarifa fija de plataforma.',
      missedCallCardTitle: 'Recuperación de Llamadas (35%)',
      missedCallCardBody:
        'Respuesta SMS instantánea en EN/ES/PT vía Telnyx antes de que llamen al siguiente resultado en Google.',
      replacementCardTitle: 'Mejora en Cierre de Reemplazos',
      replacementCardBody:
        'Propuestas Bueno/Mejor/Óptimo lado a lado con crédito fiscal 30%, planes GoodLeap/Synchrony/GreenSky y ahorro kWh.',
      crmSavingsCardTitle: 'Ahorro vs. CRM Tradicional de $350/Camioneta',
      crmSavingsSuffix: '/mes ahorrados',
      disclaimer:
        'Proyección aritmética exacta calculada con tus entradas; los resultados reales varían según volumen de llamadas, tasa de cierre y estacionalidad.',
    },
    lifecycle: {
      badge: 'Ciclo de Vida Real HVAC en Florida Central',
      title: 'Todo lo que Atraviesa un Sistema HVAC — Resuelto en Un Solo Sistema',
      subtitle:
        'Selecciona cualquier falla real, cumplimiento refrigerante EPA 2026, escenario de tormenta eléctrica o hito de mantenimiento a 10 años.',
      tabs: {
        all: 'Los 8 Escenarios',
        emergency: 'Fallas de Emergencia',
        technical: 'EPA y Técnico',
        longevity: 'Tormenta y Longevidad',
      },
      stagePrefix: 'ETAPA',
      categories: {
        emergency: 'EMERGENCIA',
        technical: 'TÉCNICO',
        longevity: 'LONGEVIDAD',
      },
      activeBriefing: 'RESUMEN ACTIVO',
      inspectStage: 'Ver Etapa',
      briefingSuffix: 'DETALLE',
      symptomLabel: 'Síntoma del Propietario',
      techSpecLabel: 'Especificación del Técnico',
      osFlowLabel: 'Flujo Automatizado del Sistema',
      stages: {
        'heatwave-capacitor': {
          title: 'Ola de Calor 98F y Falla de Capacitor / Contactor',
          subtitle: 'El ventilador exterior se detiene o el compresor zumba en horas pico',
          homeownerSymptom: 'La casa sube de 84F mientras el condensador queda apagado o zumbando.',
          techTargetSpec: 'Verificar capacitor 45/5 µF dentro del 6%, limpiar contactor y medir amperaje RLA.',
          osWorkflow: 'Triaje 60s -> Despacho Prioritario -> Opciones Claras Bueno/Mejor/Óptimo',
          ctaLabel: 'Iniciar Triaje Sin Aire (60s)',
        },
        'condensate-float-trip': {
          title: 'Drenaje Tapado y Corte por Flotador SS2',
          subtitle: 'Termostato en blanco o agua acumulándose en el clóset de la manejadora',
          homeownerSymptom: 'El termostato se apaga de golpe o el interruptor de bandeja corta el frío.',
          techTargetSpec: 'Limpiar PVC primario al vacío, probar continuidad 24V y aplicar pastilla antibiofilm.',
          osWorkflow: 'Selector (Fuga / Pantalla Apagada) -> Alerta al Técnico -> Registro Verificado',
          ctaLabel: 'Reportar Fuga / Apagado',
        },
        'frozen-evaporator-coil': {
          title: 'Serpentín Evaporador Congelado y Presión Estática',
          subtitle: 'Hielo en tubería de succión y flujo débil de aire tibio en rejillas',
          homeownerSymptom: 'Sale apenas un hilo de aire y se forma escarcha en la tubería interior.',
          techTargetSpec: 'Restaurar estática total < 0.60 IWC, limpiar turbina y validar delta-T 18-22F.',
          osWorkflow: 'Asistente Códigos OEM -> Registro Offline en Ático -> PDF Diagnóstico Rellenable',
          ctaLabel: 'Abrir Diagnóstico de Campo',
        },
        'epa-2026-refrigerant': {
          title: 'Transición EPA 2026 R-410A a R-454B / R-32 A2L',
          subtitle: 'Recuperación EPA 608, ajuste recalentamiento/subenfriamiento y sensores A2L',
          homeownerSymptom: 'Aire tibio o ventilador continuo por activación de sensor de fuga A2L.',
          techTargetSpec: 'Ajustar subenfriamiento 10-12F (TXV), registrar serie de cilindro y placa RDS.',
          osWorkflow: 'Bitácora Digital EPA 2026 -> Registro Verificado -> PDF Cumplimiento Rellenable',
          ctaLabel: 'Descargar PDF EPA Rellenable',
        },
        'lightning-hurricane-protection': {
          title: 'Protección contra Rayos y Base Antihuracanes en Florida',
          subtitle: 'Blindaje de tarjetas inverter ante picos eléctricos y anclajes normativos',
          homeownerSymptom: 'Un corte de luz dispara el breaker o daña la tarjeta inverter variable.',
          techTargetSpec: 'Supresor dedicado HVAC + base elevada de concreto y sujetadores Código Florida.',
          osWorkflow: 'Motor Tormentas NOAA KMCO -> Alerta en Cabecera -> Aviso Comfort Club',
          ctaLabel: 'Ver Especificaciones de Tormenta',
        },
        'inverter-humidity-control': {
          title: 'Control Inverter de Humedad (46% HR)',
          subtitle: 'Eliminando la sensación húmeda a 74F causada por equipos de una etapa sobredimensionados',
          homeownerSymptom: 'La casa se siente pegajosa o con olor a humedad aunque marque 72F.',
          techTargetSpec: 'Modulación variable 35-100% con 18.5 SEER2 de extracción latente de humedad.',
          osWorkflow: 'Crédito 25C 30% + Reembolsos OUC/Duke/KUA + Cálculo ROI 3,360-CDD Orlando',
          ctaLabel: 'Calcular ROI Inverter',
        },
        'copper-brazing-ductwork': {
          title: 'Soldadura con Nitrógeno y Sellado de Ductos en Ático',
          subtitle: 'Evitando escoria en cobre, fugas en plenums y ganancia térmica a 130F',
          homeownerSymptom: 'Los cuartos traseros quedan 6 grados más calientes que el pasillo central.',
          techTargetSpec: 'Transiciones selladas con masilla, ductos troncales R-8 y caudal CFM balanceado.',
          osWorkflow: 'Auditoría Manual J y Estática -> Propuesta Longevidad -> PDF Prellenado',
          ctaLabel: 'Ver Matemática Reparar vs. Reemplazar',
        },
        'nfc-passport-comfort-club': {
          title: 'Pasaporte Digital a 10 Años y Comfort Club',
          subtitle: 'Etiquetas NFC en manejadoras y afinaciones preventivas cada 6 meses',
          homeownerSymptom: 'Olvidar tamaño de filtros, vencimiento de garantía o historial al vender.',
          techTargetSpec: 'Verificación semestral de recalentamiento y capacitor + alertas de filtro MERV.',
          osWorkflow: 'Sticker NFC / QR (/tap/unit/:id) -> PDF Pasaporte Imprimible -> Auto-Mantenimiento',
          ctaLabel: 'Ver Demo Pasaporte NFC',
        },
      },
    },
    liveTour: {
      badge: 'Cero Promesas Vacías — Todo Corre en Vivo Dentro del Sistema',
      title: 'Prueba Cada Módulo de Producción Antes de Registrarte',
      subtitle:
        'Haz clic en cualquier tarjeta para inspeccionar en vivo el portal de clientes, tableta técnica, despacho, NFC o PDFs rellenables.',
      modules: [
        {
          href: '/?view=homeowner',
          title: 'Triaje Sin Aire 60s y Motor de Cotización',
          badge: 'PORTAL PROPIETARIO',
          cta: 'Probar Flujo de Cliente',
          summary:
            'Triaje instantáneo EN/ES/PT, carga de foto de placa, precios transparentes Bueno/Mejor/Óptimo con crédito fiscal 30%, planes GoodLeap/Synchrony/GreenSky y rastreo en vivo.',
        },
        {
          href: '/tech',
          title: 'Tableta de Técnico Offline y EPA 2026 A2L',
          badge: 'MODO TÉCNICO',
          cta: 'Abrir Tableta Técnica',
          summary:
            'Despacho GPS con botones grandes, checklist recalentamiento/subenfriamiento/delta-T, bitácora R-454B/R-32 sin señal y asistente de fallas OEM.',
        },
        {
          href: '/admin',
          title: 'Panel del Dueño, Brand Studio y Bóveda API',
          badge: 'CENTRO DE MANDO',
          cta: 'Inspeccionar Centro de Mando',
          summary:
            'Personaliza marca y licencia en 30 segundos, conecta Telnyx, QuickBooks Online, GoodLeap/Synchrony/GreenSky y Stripe en la bóveda cifrada.',
        },
        {
          href: '/tap/unit/UNIT-CLIMATE-01',
          title: 'Stickers Físicos NFC en Manejadora y QR',
          badge: 'NFC AL INSTANTE',
          cta: 'Ver Pasaporte del Equipo',
          summary:
            'El cliente toca el sticker para ver tamaño de filtro, specs SEER2 y pedir auxilio en 1 toque; el técnico ve todo el historial mecánico.',
        },
        {
          href: '/downloads',
          title: '5 PDFs Ejecutivos AcroForm Rellenables',
          badge: 'SUITE PDF RELLENABLE',
          cta: 'Abrir Centro de PDFs',
          summary:
            'Descarga o prellena Hojas de Propuesta, Reportes EPA 2026, Pasaportes de Equipo, Contratos Comfort Club y Guías de Lanzamiento.',
        },
      ],
    },
    pricing: {
      comparisonTitle: 'Por Qué los Dueños Reemplazan Software por Asiento en Un Fin de Semana',
      colCapability: 'Capacidad',
      colLegacy: 'Herramientas Tradicionales',
      colHvacOs: 'Sistema hvac.unykorn.ai',
      comparisonRows: [
        {
          capability: 'Estructura de Precios',
          legacy: '$300-$450 por técnico al mes + módulos extra',
          hvacOs: 'Tarifa fija por sucursal — cero multas por técnico adicional',
        },
        {
          capability: 'Llamadas Perdidas y Nocturnas',
          legacy: 'Buzón de voz o call center externo costoso',
          hvacOs: 'Triaje Voz/SMS Telnyx 24/7 + respuesta EN/ES/PT inmediata',
        },
        {
          capability: 'Etiquetas de Equipo y Recompra',
          legacy: 'Calcomanías de papel que se borran con la humedad',
          hvacOs: 'Pasaportes digitales NFC + QR resistentes en cada manejadora',
        },
        {
          capability: 'EPA 2026 A2L y Propuestas',
          legacy: 'Calculadoras manuales y hojas sin formato',
          hvacOs: 'Crédito Fiscal 30% exacto + Reembolsos + PDFs Rellenables AcroForm',
        },
        {
          capability: 'SEO Local y Buscadores IA',
          legacy: 'Requiere agencia externa de $2,000/mes aparte',
          hvacOs: 'Páginas locales JSON-LD, llms.txt y APIs de reserva integradas',
        },
        {
          capability: 'Control de Datos y Envíos',
          legacy: 'Plataforma cerrada y mensajes masivos sin control',
          hvacOs: 'Tu propia base de datos dedicada + bóveda cifrada + cola de aprobación',
        },
        {
          capability: 'Sincronización Contable',
          legacy: 'Exportaciones manuales o conectores externos caros',
          hvacOs: 'Sincronización bidireccional QuickBooks Online (facturas, pagos, impuestos y costos)',
        },
        {
          capability: 'Financiamiento al Consumidor',
          legacy: 'Pestaña aparte o solicitudes de crédito en papel',
          hvacOs: 'Planes mensuales GoodLeap, Synchrony HOME y GreenSky integrados en cotizaciones',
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
          tagline: 'Para dueños-operadores de 1-3 camionetas dejando atrás hojas de cálculo.',
          includedVansLabel: 'Hasta 3 Camionetas (Tarifa Fija)',
          features: [
            'Triaje trilingüe EN / ES / PT y rastreador en vivo con tu marca',
            'Opciones Bueno / Mejor / Óptimo + motor de crédito 30% y reembolsos',
            'Tableta de campo con registro offline EPA 2026 y delta-T',
            'Recuperación de llamadas perdidas Telnyx 24/7 con cola de aprobación',
            '25 stickers iniciales NFC Pasaporte de Equipo + hoja QR',
          ],
        },
        fleet: {
          name: 'Flota Regional OS',
          badge: 'MÁS POPULAR',
          tagline: 'Para flotas de 4-15 camionetas escalando cierres de reemplazo.',
          includedVansLabel: 'Hasta 15 Camionetas (Cero Cobros por Técnico)',
          features: [
            'Todo lo anterior + despacho multiflota y matriz de demanda por ZIP',
            'Sincronización bidireccional QuickBooks Online + financiamiento GoodLeap / Synchrony / GreenSky',
            'Banner en vivo NOAA de calor extremo y tormentas con alertas automáticas',
            'Páginas locales SEO / GEO / AEO + APIs de agenda para asistentes IA',
            'Suite ejecutiva de PDFs AcroForm rellenables con tu marca',
            '100 pasaportes NFC, etiquetas de camioneta y códigos de promoción',
          ],
        },
        enterprise: {
          name: 'Empresa Multi-Mercado',
          badge: 'ESCALA TOTAL',
          tagline: 'Para operadores con 16+ camionetas lanzando su propia app en Google Play.',
          includedVansLabel: 'Camionetas Ilimitadas y Múltiples Condados',
          features: [
            'Todo lo anterior + dominio dedicado y aplicación 100% marca blanca',
            'Empaquetado Google Play Store (TWA + Capacitor) en tu propia cuenta',
            'Agentes trilingües de prueba visual y reseñas de Google sin riesgo',
            'Bóveda API cifrada para QuickBooks, GoodLeap, Synchrony, GreenSky, Stripe y Meta',
            'Onboarding prioritario, base de datos dedicada y 500 tags NFC',
          ],
        },
      },
    },
    signup: {
      badge: 'Reserva de Lanzamiento en 60 Segundos',
      title: 'Reclama Tu Territorio Metro y Sistema Marca Blanca',
      subtitle:
        'Reserva tu instancia propia (`tuempresa.unykorn.ai` o dominio personalizado), paquete inicial de stickers NFC y línea local Telnyx 24/7.',
      summaryTierLabel: 'Plan Seleccionado',
      summaryFleetLabel: 'Tamaño de Flota',
      summaryAnnualLiftLabel: 'Incremento Anual Proyectado',
      vansSuffix: 'Camionetas',
      perMonth: '/mes',
      perYear: '/año',
      guarantee:
        'Cero spam y cero sorpresas por asiento. Tu especialista revisa tu reserva y envía tu enlace de configuración Brand Studio y Bóveda API.',
      companyLabel: 'Nombre de Tu Empresa HVAC',
      companyPlaceholder: 'Sunshine State Air & Heat LLC',
      ownerLabel: 'Nombre Completo del Dueño / Gerente',
      ownerPlaceholder: 'Jordan Ramírez',
      emailLabel: 'Correo Laboral',
      emailPlaceholder: 'jordan@sunshinestatehvac.com',
      phoneLabel: 'Teléfono Móvil / Despacho',
      phonePlaceholder: '(407) XXX-XXXX',
      metroLabel: 'Área Metropolitana / Territorio Principal',
      zipLabel: 'Código Postal HQ (ZIP)',
      softwareLabel: 'Software Actual de Despacho / CRM',
      softwareOptions: [
        { value: 'ServiceTitan', label: 'ServiceTitan' },
        { value: 'Housecall Pro', label: 'Housecall Pro' },
        { value: 'Jobber / Workiz', label: 'Jobber / Workiz' },
        { value: 'Spreadsheets / Paper', label: 'Hojas de Cálculo / Papel' },
        { value: 'New Launch', label: 'Nuevo Lanzamiento HVAC' },
      ],
      checkTelnyx: 'Número Local Telnyx 24/7',
      checkNfc: 'Pack Inicial Stickers NFC',
      checkPlayStore: 'App Android Google Play',
      notesPlaceholder: 'Notas opcionales (ej. fecha meta, condados atendidos, idiomas)',
      submitBtn: 'Reservar Mi Territorio y Generar Guía de Lanzamiento',
      submittingBtn: 'Reservando Tu Sucursal...',
      errorFallback: 'No se pudo completar la reserva',
      successHeading: 'Territorio Reservado:',
      recordLabel: 'Registro:',
      queueLabel: 'ID en cola de aprobación:',
      downloadPlaybookBtn: 'Descargar Tu Guía PDF de Lanzamiento con Marca',
    },
    gallery: {
      badge: 'Maestría Mecánica en Florida Central',
      title: 'Construido para Más de 3,300 Horas de Aire al Año en Orlando',
      pdfCenterBtn: 'Abrir Centro de PDFs Rellenables',
      items: [
        {
          src: '/images/photos/carrier-heat-pump.jpg',
          title: 'Condensador Inverter Alta Eficiencia',
          tag: 'BASE ANTIHURACANES + LÍNEA LIMPIA',
          caption:
            'Bomba de calor exterior de velocidad variable montada en base elevada antivibración resistente a tormentas.',
        },
        {
          src: '/images/photos/refrigerant-gauge-check.jpg',
          title: 'Manómetro Digital y Precisión EPA 608',
          tag: 'SUBENFRIAMIENTO R-454B / R-410A',
          caption:
            'Verificación exacta de recalentamiento, subenfriamiento y cumplimiento EPA 2026 de carga y recuperación.',
        },
        {
          src: '/images/photos/copper-refrigerant-piping.jpg',
          title: 'Soldadura en Cobre y Plenum Sellado',
          tag: 'SOLDADURA PURGADA CON NITRÓGENO',
          caption:
            'Fabricación limpia de líneas de succión/líquido y transiciones herméticas en manejadora.',
        },
        {
          src: '/images/photos/florida-storm-surge.jpg',
          title: 'Escudo contra Rayos y Picos en Florida',
          tag: 'LISTO PARA ALERTAS NOAA',
          caption:
            'Supresores dedicados en condensador y anclajes aprobados para tormentas eléctricas vespertinas.',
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
          title: 'Ductería Metálica y Plenums Sellados',
          tag: 'BALANCEO DE PRESIÓN ESTÁTICA',
          caption:
            'Ductos troncales aislados y sellados con masilla para eliminar ganancia térmica en áticos.',
        },
        {
          src: '/images/photos/hvac-field-service.jpg',
          title: 'Diagnóstico de Serpentín V y Flujo',
          tag: 'META DELTA-T 18-22F',
          caption:
            'Inspección directa de serpentín, pruebas de presión estática y verificación de seguridad en drenaje.',
        },
        {
          src: '/images/photos/inverter-heat-pump-closeup.jpg',
          title: 'Bomba de Calor Inverter Descarga Lateral',
          tag: '18.5 SEER2 DISEÑO COMPACTO',
          caption:
            'Condensador ultrasilencioso ideal para patios estrechos en Winter Park y Lake Nona.',
        },
      ],
    },
    serviceAreas: {
      badge: 'Condados de Orange, Osceola y Seminole',
      title: 'Guías Locales de Climatización en Florida Central',
      guideA2lBtn: 'Guía Refrigerante A2L 2026',
      guideRepairBtn: 'Reparar vs. Reemplazar',
      countySuffix: 'Condado',
      summaries: {
        'lake-nona':
          'Despacho de emergencia en la misma hora e instalaciones inverter 18+ SEER2 en Laureate Park, Eagle Creek y NorthLake Park.',
        'st-cloud':
          '20 años sirviendo a St. Cloud, Narcoossee y Harmony con diagnóstico honesto, interruptores de drenaje y reemplazos R-454B.',
        kissimmee:
          'Reparación de emergencia trilingüe EN/ES/PT, reembolsos KUA y protección preventiva Comfort Club para hogares y rentas.',
        'winter-park':
          'Bombas de calor inverter ultrasilenciosas, plenums a medida y renovación de clósets de aire en Winter Park y Maitland.',
        'dr-phillips':
          'Balanceo de ductos multizona, deshumidificación integral y servicio el mismo día para Bay Hill, Vizcaya y Windermere.',
        sanford:
          'Diagnóstico mecánico licenciado en el condado Seminole, mejoras con reembolso Duke Energy y protección contra tormentas.',
        'hunters-creek':
          'Reparación rápida de enfriamiento, sellado de ductos y reemplazos con reembolso OUC en Hunters Creek y Southchase.',
        'greater-orlando':
          'Despacho de emergencia 24/7 en los condados de Orange, Osceola y Seminole respaldado por más de 20 años de experiencia.',
      },
    },
    downloadsHub: {
      badge: 'Suite Interactiva de Documentos AcroForm',
      title: 'PDFs Ejecutivos Rellenables y Hojas HVAC',
      subtitleBeforeBrand:
        'Cada documento incluye campos de texto interactivos, listas desplegables, casillas y líneas de firma editables en Adobe Acrobat, Chrome, Edge, Vista Previa y celulares — personalizados para',
      subtitleAfterLicense: '',
      downloadAppBtn: 'Descarga la App Móvil y de Escritorio Aquí',
      prefillTitle: 'Parámetros Opcionales de Prellenado en Vivo (Aplicados Abajo)',
      homeownerLabel: 'Nombre del Propietario',
      homeownerPlaceholder: 'Opcional (dejar vacío para formulario en blanco)',
      cityLabel: 'Ciudad / Submercado',
      tonnageLabel: 'Capacidad (Toneladas)',
      seerLabel: 'SEER Actual del Equipo',
      utilityLabel: 'Compañía Eléctrica',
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
      pageSingular: 'PÁGINA',
      pagePlural: 'PÁGINAS',
      fillableBadge: 'PDF RELLENABLE',
      downloadBtn: 'Descargar Rellenable',
      previewBtn: 'Vista Previa',
      catalog: {
        'proposal-quote': {
          title: 'Propuesta Bueno / Mejor / Óptimo y Hoja de Reembolsos',
          subtitle:
            'Propuesta interactiva de 2 páginas precalculada con crédito fiscal 25C del 30%, reembolsos OUC/Duke/KUA, ahorro kWh en Orlando y firma.',
          fieldsSummary: '28+ campos rellenables de texto, listas, casillas y firma',
        },
        'diagnostic-epa': {
          title: 'Reporte de Diagnóstico de Campo y Cumplimiento EPA 2026',
          subtitle:
            'Hoja técnica de 2 páginas con recalentamiento, subenfriamiento, delta-T, presión estática, capacitor, revisiones A2L y bitácora EPA 608.',
          fieldsSummary: '32+ campos rellenables de telemetría, seguridad y EPA 608',
        },
        'equipment-passport': {
          title: 'Pasaporte de Salud del Equipo y Certificado de Garantía',
          subtitle:
            'Registro ejecutivo de 1 página con modelo/serie, medidas de filtro, enlace NFC, tabla de 5 visitas y cobertura de garantía.',
          fieldsSummary: '30+ campos rellenables de equipo, bitácora y garantía',
        },
        'comfort-club': {
          title: 'Acuerdo de Mantenimiento Preventivo Comfort Club',
          subtitle:
            'Inscripción de 1 página y checklist de 12 puntos semestrales con programación de filtros y prioridad en olas de calor.',
          fieldsSummary: '24+ campos rellenables de plan, checklist 12 puntos y firma',
        },
        'operator-playbook': {
          title: 'Guía de Lanzamiento y Configuración para Operadores HVAC',
          subtitle:
            'Cuaderno de 2 páginas para Brand Studio, despacho Telnyx 24/7, Bóveda Stripe/QuickBooks, stickers NFC/QR y publicación Google Play.',
          fieldsSummary: '26+ casillas de preparación operativa y campos de estado',
        },
      },
    },
  },
  pt: {
    platformHero: {
      badge: 'hvac.unykorn.ai | Sistema Operacional HVAC Completo',
      title: 'Pare de Perder $4,200+ Toda Semana com Ligações Perdidas, Orçamentos no Papel e Despacho Lento.',
      subtitle:
        'Lance um sistema operacional HVAC completo com a sua marca: retorno automático trilíngue (EN/ES/PT) 24/7 para ligações perdidas, orçamentos Bom/Melhor/Ideal com 30% de Crédito Fiscal Federal e financiamento GoodLeap/Synchrony/GreenSky, sincronização QuickBooks Online, tablet offline EPA 2026 e passaportes NFC—sem taxas por técnico.',
      ctaReserve: 'Reserve Seu Território em 60s',
      ctaTour: 'Testar Portais ao Vivo',
      ctaDownloadApp: 'Baixe o App Aqui',
      pillMissedCall: 'Captura 24/7 de Chamadas',
      pillZeroFees: 'Zero Taxas por Furgão',
      pillOwnKeys: 'Suas Chaves e Seu Banco',
      liveDeploymentTag: 'IMPLANTAÇÃO AO VIVO: FLÓRIDA CENTRAL',
      openHomeownerDemo: 'Abrir Demo do Cliente',
      cards: [
        { title: 'Estúdio de Marca', body: 'Troque nome, licença e promos ao vivo em /admin.' },
        { title: 'Adesivos NFC + QR', body: 'Transforme cada unidade interna em link de despacho 1-toque.' },
        { title: 'PDFs Preenchíveis', body: '5 propostas AcroForm, logs EPA e contratos.' },
      ],
    },
    scene3d: {
      badge: 'NÚCLEO HVAC 3D INTERATIVO LIQUID GLASS',
      title: 'Visualizador em Tempo Real de Fluxo Térmico, Serpentina e Falhas',
      simBadge: 'Simulação de Engenharia 3D Interativa',
      webglFallback:
        'Visualização WebGL indisponível neste dispositivo; a telemetria técnica continua ativa ao lado.',
      airflowBanner: 'RETORNO QUENTE -> INSUFLAMENTO FRIO',
      hudDeltaT: 'DELTA-T',
      hudStatic: 'ESTÁTICA',
      hudSuperheat: 'SUPERAQUEC.',
      hudSubcool: 'SUBRESFRIAM.',
      selectorPrompt: 'Selecione uma Condição Real HVAC para Transformar o Núcleo 3D',
      modes: {
        inverter_cooling: {
          label: 'Resfriamento Inverter Velocidade Variável 72F',
          shortLabel: 'Inverter 72F',
          statusTag: 'ESTADO ÓTIMO ESTÁVEL',
          summary:
            'Modulação contínua em baixo estágio mantém 46% de umidade relativa interna com consumo mínimo em Orlando.',
        },
        heatwave_98f: {
          label: 'Carga Máxima em Onda de Calor 98F em Orlando',
          shortLabel: 'Calor 98F',
          statusTag: 'PICO ESTÁGIO 2 ATIVO',
          summary:
            'Alta pressão externa aciona RPM máximo do inverter e libera vagas prioritárias de emergência automaticamente.',
        },
        coil_freeze: {
          label: 'Carga Baixa / Congelamento da Serpentina',
          shortLabel: 'Serpentina Congelada',
          statusTag: 'ALERTA DE FLUXO E CARGA',
          summary:
            'Filtro obstruído ou pouco fluido derruba a sucção abaixo de 32F, formando gelo na serpentina e cortando o vento.',
        },
        drain_float_trip: {
          label: 'Dreno Entupido e Desarme da Boia SS2',
          shortLabel: 'Bloqueio Dreno',
          statusTag: 'CORTE DE SEGURANÇA 24V',
          summary:
            'Algas da umidade da Flórida entopem o PVC primário; a chave boia SS2 abre o sinal 24V evitando vazamento no teto.',
        },
        capacitor_stress: {
          label: 'Capacitor 45/5 µF Fraco / Sobrecarga de Partida',
          shortLabel: 'Falha Capacitor',
          statusTag: 'SOBRECORRENTE ELÉTRICA',
          summary:
            'Microfarads caem >6% abaixo da especificação sob calor de 95F, desarmando o protetor térmico do compressor.',
        },
        hurricane_surge: {
          label: 'Escudo contra Tempestades e Surtos Elétricos',
          shortLabel: 'Escudo Tempestade',
          statusTag: 'SURTO E FIXAÇÃO ARMADOS',
          summary:
            'Protetor de surto dedicado absorve picos da rede enquanto fixadores do Código da Flórida prendem a base elevada.',
          deltaT: 'Em Espera',
          superheat: 'Seguro',
          subcooling: 'Seguro',
        },
      },
    },
    downloadApp: {
      badgeDevices: 'App para iOS, Android e Desktop',
      badgeOffline: 'Pronto Offline no Sótão',
      platformSubtitle:
        'Instale o Sistema Operacional HVAC ao vivo no Android, iPhone, iPad ou computador aqui mesmo com um toque — e todo lançamento inclui pacote com sua marca pronto para publicação na Google Play Store (TWA / Capacitor).',
      installBtn: 'Baixar e Instalar App Agora',
      installedBtn: 'App Instalado Neste Dispositivo',
      copyBtn: 'Copiar Link Direto do App',
      copiedBtn: 'Link Copiado',
      installingNotice: 'Instalando aplicativo no seu dispositivo...',
      installedNotice: 'Instalado com sucesso na tela inicial ou área de trabalho.',
      dismissedNotice:
        'Aviso fechado — use o passo a passo rápido ou o QR code no celular abaixo quando quiser.',
      iosFocusNotice:
        'No iPhone/iPad: toque em Compartilhar no Safari -> "Adicionar à Tela de Início" abaixo, ou escaneie o QR code.',
      defaultFocusNotice:
        'Siga o guia rápido de 2 passos destacado abaixo ou escaneie o QR code diretamente pela câmera do celular.',
      directUrlPrefix: 'URL direta de instalação:',
      osTabs: {
        android: {
          label: 'Android / Chrome',
          badge: 'Instalação Nativa 1-Toque',
          steps: [
            'Toque em "Baixar e Instalar App Agora" acima (ou abra o menu do Chrome -> Instalar aplicativo).',
            'Confirme "Instalar" — o app vai para a tela inicial Android com modo offline no sótão e suporte Google Play TWA.',
          ],
        },
        ios: {
          label: 'iPhone e iPad',
          badge: 'Safari Adicionar à Tela',
          steps: [
            'Abra esta página no Safari e toque no ícone Compartilhar na barra inferior ou superior.',
            'Role e toque em "Adicionar à Tela de Início", depois em "Adicionar" para abrir em tela cheia.',
          ],
        },
        desktop: {
          label: 'Windows e Mac',
          badge: 'App Independente no Computador',
          steps: [
            'Clique em "Baixar e Instalar App Agora" acima ou no ícone de instalação na barra do Chrome / Edge.',
            'Fixe na barra de tarefas do Windows ou Dock do Mac para abrir a central e PDFs com 1 clique.',
          ],
        },
      },
      playStoreTitle: 'Pronto para Google Play Store',
      playStoreBody:
        'Inclui wrapper Android TWA e Capacitor para empresas publicarem com conta própria na Google Play.',
      brandedTitle: 'Com a Marca de',
      brandedBodyText:
        'A mesma instalação entrega triagem de clientes, checklist offline do técnico e central de despacho.',
      qrTitle: 'ESCANEIE NO CELULAR',
      qrBadge: 'QR AO VIVO',
      qrGenerating: 'Gerando QR...',
      roles: {
        homeowner: {
          label: 'App do Cliente',
          note: 'Triagem sem ar frio em 60s, orçamento Bom/Melhor/Ideal, mapa ao vivo e Comfort Club.',
        },
        tech: {
          label: 'Tablet do Técnico',
          note: 'Checklists offline no sótão, registro EPA 2026 A2L, superaquecimento/subresfriamento e falhas.',
        },
        admin: {
          label: 'Central Despacho',
          note: 'Painel do dono, mapa por ZIP, fila de aprovação, Brand Studio e adesivos NFC/QR.',
        },
      },
      brandedBodyPrefix: 'Com a marca de',
    },
    roiCalculator: {
      badge: 'Calculadora Exata de Recuperação de Receita',
      title: 'Quanto de Receita Sua Frota Está Deixando na Mesa?',
      subtitle:
        'Ajuste sua quantidade real de veículos e ligações perdidas por semana para calcular a recuperação mensal e a economia sem taxas por usuário.',
      lockBtn: 'Garantir Território e Plano',
      vansLabel: 'Veículos de Serviço Ativos:',
      vansSuffix: 'Veículos',
      missedCallsLabel: 'Ligações Perdidas / Caixa Postal por Semana:',
      missedCallsSuffix: 'chamadas/sem',
      avgRepairLabel: 'Ticket Médio de Reparo:',
      avgReplaceLabel: 'Ticket Médio de Troca Alta Eficiência:',
      planLabel: 'Plano Selecionado do Sistema',
      planOptions: {
        growth: 'Filial Crescimento ($299/mês fixo)',
        fleet: 'Frota Regional OS ($599/mês fixo)',
        enterprise: 'Empresa Multi-Mercado ($1,299/mês fixo)',
      },
      annualLiftLabel: 'Ganho Anual Projetado e Economia em Software',
      paybackPrefix: 'Retorno Est.:',
      daySingular: 'Dia',
      dayPlural: 'Dias',
      perYearSuffix: '/ ano',
      monthlyPrefix: 'Total mensal:',
      monthlyVs: 'vs.',
      monthlySuffix: 'mensalidade fixa da plataforma.',
      missedCallCardTitle: 'Recuperação de Chamadas (35%)',
      missedCallCardBody:
        'SMS instantâneo EN/ES/PT via Telnyx garante o cliente antes que ele ligue para o concorrente.',
      replacementCardTitle: 'Aumento em Trocas Fechadas',
      replacementCardBody:
        'Propostas Bom/Melhor/Ideal lado a lado com crédito fiscal de 30%, financiamento GoodLeap/Synchrony/GreenSky e kWh.',
      crmSavingsCardTitle: 'Economia vs. CRMs Tradicionais de $350/Veículo',
      crmSavingsSuffix: '/mês economizados',
      disclaimer:
        'Projeção aritmética exata com base nos dados acima; os resultados reais variam por volume, taxa de conversão e sazonalidade.',
    },
    lifecycle: {
      badge: 'Ciclo de Vida Real HVAC na Flórida Central',
      title: 'Tudo o que Um Sistema HVAC Enfrenta — Resolvido em Um Só Lugar',
      subtitle:
        'Escolha abaixo qualquer falha real, conformidade EPA 2026, tempestade com raios ou marco de manutenção em 10 anos.',
      tabs: {
        all: 'Todos os 8 Cenários',
        emergency: 'Falhas de Emergência',
        technical: 'EPA e Técnico',
        longevity: 'Tempestade e Durabilidade',
      },
      stagePrefix: 'ETAPA',
      categories: {
        emergency: 'EMERGÊNCIA',
        technical: 'TÉCNICO',
        longevity: 'LONGEVIDADE',
      },
      activeBriefing: 'PAINEL ATIVO',
      inspectStage: 'Ver Etapa',
      briefingSuffix: 'RESUMO',
      symptomLabel: 'Sintoma do Cliente',
      techSpecLabel: 'Padrão Técnico Máster',
      osFlowLabel: 'Fluxo Automatizado do Sistema',
      stages: {
        'heatwave-capacitor': {
          title: 'Onda de Calor 98F e Falha de Capacitor / Contatora',
          subtitle: 'Ventilador externo para ou compressor faz zumbido nos horários de pico',
          homeownerSymptom: 'Temperatura interna passa de 84F enquanto a condensadora fica silenciosa.',
          techTargetSpec: 'Testar capacitor 45/5 µF dentro de 6%, inspecionar contatora e corrente RLA.',
          osWorkflow: 'Triagem 60s -> Despacho Prioritário -> Orçamento Bom/Melhor/Ideal',
          ctaLabel: 'Iniciar Triagem Sem Frio (60s)',
        },
        'condensate-float-trip': {
          title: 'Dreno de Condensado Entupido e Boia SS2',
          subtitle: 'Termostato apagado ou água vazando perto do armário interno',
          homeownerSymptom: 'Termostato apaga de repente ou sensor de bandeja desliga o sistema.',
          techTargetSpec: 'Desentupir linha PVC a vácuo, testar sinal 24V da boia e aplicar pastilha.',
          osWorkflow: 'Seletor (Vazamento / Tela Apagada) -> Alerta Técnico -> Log Verificado',
          ctaLabel: 'Abrir Chamado Vazamento / Tela',
        },
        'frozen-evaporator-coil': {
          title: 'Serpentina Congelada e Pressão Estática Alta',
          subtitle: 'Gelo na linha de sucção e fluxo fraco de ar morno nas grelhas',
          homeownerSymptom: 'Vento quase some e forma gelo nos tubos internos de cobre.',
          techTargetSpec: 'Ajustar pressão estática < 0.60 IWC, limpar rotor e confirmar delta-T 18-22F.',
          osWorkflow: 'Assistente Códigos OEM -> Log Offline Sótão -> PDF Diagnóstico',
          ctaLabel: 'Abrir Diagnóstico de Campo',
        },
        'epa-2026-refrigerant': {
          title: 'Transição EPA 2026 R-410A para R-454B / R-32 A2L',
          subtitle: 'Recolhimento EPA 608, ajuste fino e sensores de detecção A2L',
          homeownerSymptom: 'Ar morno ou ventilador contínuo por detecção de sensor A2L.',
          techTargetSpec: 'Subresfriamento 10-12F (TXV), registrar série do cilindro e placa RDS.',
          osWorkflow: 'Log Digital EPA 2026 -> Registro Verificado -> PDF Conformidade EPA',
          ctaLabel: 'Baixar PDF EPA Preenchível',
        },
        'lightning-hurricane-protection': {
          title: 'Raios na Flórida e Base Homologada contra Furacões',
          subtitle: 'Protegendo placas inverter contra surtos elétricos e fixação mecânica',
          homeownerSymptom: 'Queda de energia desarma disjuntor ou queima placa inverter.',
          techTargetSpec: 'Supressor de surto dedicado + base elevada de concreto e suportes oficiais.',
          osWorkflow: 'Motor NOAA KMCO -> Alerta no Topo -> Aviso Comfort Club',
          ctaLabel: 'Ver Padrões para Tempestade',
        },
        'inverter-humidity-control': {
          title: 'Controle de Umidade Inverter (46% UR)',
          subtitle: 'Acabando com ar abafado a 74F causado por máquinas comuns superdimensionadas',
          homeownerSymptom: 'Imóvel parece úmido ou com cheiro pesado mesmo com termostato em 72F.',
          techTargetSpec: 'Modulação contínua 35-100% com 18.5 SEER2 para remoção latente de umidade.',
          osWorkflow: 'Crédito 25C 30% + Descontos OUC/Duke/KUA + Cálculo ROI 3,360-CDD',
          ctaLabel: 'Calcular ROI Inverter',
        },
        'copper-brazing-ductwork': {
          title: 'Brasagem com Nitrogênio e Vedação de Dutos no Sótão',
          subtitle: 'Evitando carepa no cobre, vazamentos no plenum e calor de 130F do sótão',
          homeownerSymptom: 'Quartos do fundo ficam 6 graus mais quentes que a sala central.',
          techTargetSpec: 'Transições vedadas com mastic, dutos R-8 isolados e vazão CFM balanceada.',
          osWorkflow: 'Auditoria Manual J e Estática -> Proposta Completa -> PDF Preenchido',
          ctaLabel: 'Ver Conta Reparar vs. Trocar',
        },
        'nfc-passport-comfort-club': {
          title: 'Passaporte do Equipamento 10 Anos e Comfort Club',
          subtitle: 'Adesivos NFC na unidade interna e revisões preventivas a cada 6 meses',
          homeownerSymptom: 'Esquecer medida do filtro, prazo de garantia ou histórico na venda.',
          techTargetSpec: 'Checagem semestral de carga e capacitor + alertas automáticos de filtro.',
          osWorkflow: 'Adesivo NFC / QR (/tap/unit/:id) -> PDF Passaporte -> Revisão Automática',
          ctaLabel: 'Ver Passaporte NFC',
        },
      },
    },
    liveTour: {
      badge: 'Zero Promessas — Tudo Funciona ao Vivo Dentro Deste Sistema',
      title: 'Teste Todos os Módulos de Produção Antes de Assinar',
      subtitle:
        'Clique em qualquer cartão abaixo para explorar o portal do cliente, tablet do técnico, central, NFC ou PDFs preenchíveis.',
      modules: [
        {
          href: '/?view=homeowner',
          title: 'Triagem Sem Frio 60s e Motor de Orçamentos',
          badge: 'PORTAL CLIENTE',
          cta: 'Testar Fluxo do Cliente',
          summary:
            'Triagem EN/ES/PT, foto da etiqueta, orçamento Bom/Melhor/Ideal com crédito de 30%, planos GoodLeap/Synchrony/GreenSky e mapa ao vivo.',
        },
        {
          href: '/tech',
          title: 'Tablet Offline do Técnico e EPA 2026 A2L',
          badge: 'MODO TÉCNICO',
          cta: 'Abrir Tablet do Técnico',
          summary:
            'Roteamento GPS com botões grandes, checklist técnico, registro R-454B/R-32 offline sem sinal e assistente OEM de falhas.',
        },
        {
          href: '/admin',
          title: 'Painel do Dono, Estúdio de Marca e Cofre API',
          badge: 'CENTRAL DE MANDO',
          cta: 'Inspecionar Central do Dono',
          summary:
            'Troque marca e licença em 30s, conecte Telnyx, QuickBooks Online, GoodLeap/Synchrony/GreenSky e Stripe no cofre API criptografado.',
        },
        {
          href: '/tap/unit/UNIT-CLIMATE-01',
          title: 'Adesivos Físicos NFC e QR na Unidade Interna',
          badge: 'NFC 1-TOQUE',
          cta: 'Ver Passaporte do Equipamento',
          summary:
            'Clientes aproximam o celular para ver medida do filtro e chamar socorro em 1 toque; técnicos acessam todo o histórico de reparos.',
        },
        {
          href: '/downloads',
          title: '5 PDFs Executivos AcroForm Preenchíveis',
          badge: 'SUÍTE PDF',
          cta: 'Abrir Central de PDFs',
          summary:
            'Baixe ou preencha Propostas, Relatórios EPA 2026, Passaportes de Equipamento, Contratos Comfort Club e Manuais do Operador.',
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
          capability: 'Modelo de Preço',
          legacy: '$300-$450 por técnico/mês + módulos extras',
          hvacOs: 'Valor fixo por filial — zero cobrança por técnico adicional',
        },
        {
          capability: 'Ligações Perdidas e Plantão',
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
          legacy: 'Calculadoras manuais e orçamentos sem padrão',
          hvacOs: 'Cálculo exato de Crédito 30% + Descontos + PDFs AcroForm',
        },
        {
          capability: 'SEO Local e Buscas por IA',
          legacy: 'Exige agência separada de $2,000/mês',
          hvacOs: 'Páginas locais JSON-LD, llms.txt e APIs de agendamento nativas',
        },
        {
          capability: 'Controle de Dados e Envios',
          legacy: 'Aprisionamento de dados e disparos sem filtro',
          hvacOs: 'Seu próprio banco de dados dedicado + cofre API criptografado + fila de aprovação',
        },
        {
          capability: 'Sincronização Contábil',
          legacy: 'Exportação manual em lote ou conectores caros',
          hvacOs: 'Sincronização bidirecional QuickBooks Online (faturas, pagamentos, impostos e custos)',
        },
        {
          capability: 'Financiamento ao Consumidor',
          legacy: 'Aba separada ou propostas de crédito em papel',
          hvacOs: 'Planos mensais GoodLeap, Synchrony HOME e GreenSky direto nas cotações',
        },
      ],
      pricingBadge: 'Licença Fixa por Filial | Traga Suas Próprias Chaves API | Sem Fidelidade',
      pricingTitle: 'Escolha Seu Plano de Frota e Reserve Seu Território',
      selectedBadge: 'SELECIONADO',
      perMonth: '/ mês',
      selectedContinueBtn: 'Selecionado — Ir para Reserva de Território',
      selectPlanPrefix: 'Selecionar',
      plans: {
        growth: {
          name: 'Filial Crescimento',
          badge: 'INÍCIO E CRESCIMENTO',
          tagline: 'Para operações de 1-3 veículos saindo de planilhas e ligações perdidas.',
          includedVansLabel: 'Até 3 Veículos (Valor Fixo)',
          features: [
            'Triagem trilíngue EN / ES / PT e rastreador ao vivo com sua marca',
            'Opções Bom / Melhor / Ideal + motor de crédito 30% e descontos',
            'Tablet de campo com log offline EPA 2026 e delta-T',
            'Retorno automático Telnyx 24/7 com fila de aprovação do dono',
            '25 adesivos iniciais NFC Passaporte de Equipamento + folha QR',
          ],
        },
        fleet: {
          name: 'Frota Regional OS',
          badge: 'MAIS POPULAR',
          tagline: 'Para frotas de 4-15 veículos escalando vendas de troca completa.',
          includedVansLabel: 'Até 15 Veículos (Zero Taxas por Técnico)',
          features: [
            'Tudo do plano anterior + despacho multifrota e mapa por ZIP',
            'Sincronização bidirecional QuickBooks Online + financiamento GoodLeap / Synchrony / GreenSky',
            'Banner ao vivo NOAA de calor e tempestades com avisos preparados',
            'Páginas locais SEO / GEO / AEO + APIs de reserva para assistentes IA',
            'Suíte de PDFs AcroForm preenchíveis com sua marca própria',
            '100 passaportes NFC, etiquetas de frota e campanhas promocionais',
          ],
        },
        enterprise: {
          name: 'Empresa Multi-Mercado',
          badge: 'ESCALA COMPLETA',
          tagline: 'Para operadores com 16+ veículos lançando app próprio na Google Play.',
          includedVansLabel: 'Veículos Ilimitados e Vários Condados',
          features: [
            'Tudo do plano anterior + domínio dedicado e app 100% white-label',
            'Pacote Google Play Store (TWA + Capacitor) na sua conta de publicador',
            'Agentes trilíngues de prova visual e avaliações no Google',
            'Cofre API criptografado para QuickBooks, GoodLeap, Synchrony, GreenSky, Stripe e Meta',
            'Implantação prioritária, banco de dados dedicado e 500 etiquetas NFC',
          ],
        },
      },
    },
    signup: {
      badge: 'Reserva de Lançamento em 60 Segundos',
      title: 'Garanta Seu Território Metro e Plataforma Marca Própria',
      subtitle:
        'Reserve sua instância (`suaempresa.unykorn.ai` ou domínio próprio), pacote inicial de adesivos NFC e número local Telnyx 24/7.',
      summaryTierLabel: 'Plano Escolhido',
      summaryFleetLabel: 'Tamanho da Frota',
      summaryAnnualLiftLabel: 'Ganho Anual Projetado',
      vansSuffix: 'Veículos',
      perMonth: '/mês',
      perYear: '/ano',
      guarantee:
        'Zero spam e zero surpresas por usuário. Nosso especialista analisa sua reserva e envia o link do Brand Studio e Cofre API.',
      companyLabel: 'Nome da Empresa HVAC',
      companyPlaceholder: 'Sunshine State Air & Heat LLC',
      ownerLabel: 'Nome Completo do Dono / Diretor',
      ownerPlaceholder: 'Jordan Ramírez',
      emailLabel: 'E-mail Comercial',
      emailPlaceholder: 'jordan@sunshinestatehvac.com',
      phoneLabel: 'Celular / Telefone de Despacho',
      phonePlaceholder: '(407) XXX-XXXX',
      metroLabel: 'Região Metropolitana / Território',
      zipLabel: 'CEP / Código ZIP Principal',
      softwareLabel: 'Software Atual de Despacho / CRM',
      softwareOptions: [
        { value: 'ServiceTitan', label: 'ServiceTitan' },
        { value: 'Housecall Pro', label: 'Housecall Pro' },
        { value: 'Jobber / Workiz', label: 'Jobber / Workiz' },
        { value: 'Spreadsheets / Paper', label: 'Planilhas / Papel' },
        { value: 'New Launch', label: 'Nova Filial HVAC' },
      ],
      checkTelnyx: 'Número Local Telnyx 24/7',
      checkNfc: 'Kit Inicial Adesivos NFC',
      checkPlayStore: 'App Android Google Play',
      notesPlaceholder: 'Notas opcionais (ex. data desejada, condados, idiomas)',
      submitBtn: 'Reservar Território e Gerar Playbook de Lançamento',
      submittingBtn: 'Reservando Sua Filial...',
      errorFallback: 'Não foi possível concluir a reserva',
      successHeading: 'Território Reservado:',
      recordLabel: 'Registro:',
      queueLabel: 'ID na fila de aprovação:',
      downloadPlaybookBtn: 'Baixar Seu Playbook PDF com Sua Marca',
    },
    gallery: {
      badge: 'Maestria Mecânica na Flórida Central',
      title: 'Projetado para Mais de 3,300 Horas de Refrigeração por Ano',
      pdfCenterBtn: 'Abrir Central de PDFs Preenchíveis',
      items: [
        {
          src: '/images/photos/carrier-heat-pump.jpg',
          title: 'Condensadora Inverter Alta Eficiência',
          tag: 'BASE FURACÃO + TUBULAÇÃO LIMPA',
          caption:
            'Bomba de calor externa de velocidade variável instalada sobre base elevada antivibração.',
        },
        {
          src: '/images/photos/refrigerant-gauge-check.jpg',
          title: 'Manifold Digital e Precisão EPA 608',
          tag: 'SUBRESFRIAMENTO R-454B / R-410A',
          caption:
            'Aferição digital de superaquecimento, subresfriamento e registro EPA 2026.',
        },
        {
          src: '/images/photos/copper-refrigerant-piping.jpg',
          title: 'Tubulação de Cobre e Plenum Vedado',
          tag: 'BRASAGEM COM NITROGÊNIO',
          caption:
            'Fabricação limpa de linhas frigorígenas e transições metálicas vedadas.',
        },
        {
          src: '/images/photos/florida-storm-surge.jpg',
          title: 'Escudo contra Raios e Surtos da Flórida',
          tag: 'PRONTO PARA ALERTAS NOAA',
          caption:
            'Supressores dedicados e fixação homologada contra ventos fortes e descargas elétricas.',
        },
        {
          src: '/images/photos/smart-thermostat-live.jpg',
          title: 'Controle Preciso de Conforto e Umidade',
          tag: 'AJUSTE 46% UR',
          caption:
            'Comissionamento multiestágio ajustado para a alta umidade do verão de Orlando.',
        },
        {
          src: '/images/photos/ductwork-precision.jpg',
          title: 'Dutos Metálicos e Plenums Vedados',
          tag: 'BALANCEAMENTO DE PRESSÃO ESTÁTICA',
          caption:
            'Rede de dutos isolada e vedada eliminando perda térmica no sótão.',
        },
        {
          src: '/images/photos/hvac-field-service.jpg',
          title: 'Diagnóstico de Serpentina V e Fluxo',
          tag: 'ALVO DELTA-T 18-22F',
          caption:
            'Inspeção completa da serpentina, pressão estática e chave de segurança do dreno.',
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
      title: 'Guias Locais de Climatização na Flórida Central',
      guideA2lBtn: 'Guia Refrigerante A2L 2026',
      guideRepairBtn: 'Reparar vs. Trocar',
      countySuffix: 'Condado',
      summaries: {
        'lake-nona':
          'Despacho de emergência na mesma hora e instalações inverter 18+ SEER2 em Laureate Park, Eagle Creek e NorthLake Park.',
        'st-cloud':
          '20 anos atendendo St. Cloud, Narcoossee e Harmony com diagnóstico honesto, chaves de dreno e trocas R-454B.',
        kissimmee:
          'Reparo trilíngue EN/ES/PT, descontos KUA e proteção preventiva Comfort Club para residências e casas de temporada.',
        'winter-park':
          'Bombas de calor inverter silenciosas, plenums sob medida e modernização de closets de ar em Winter Park e Maitland.',
        'dr-phillips':
          'Balanceamento de dutos multizona, desumidificação integral e atendimento no mesmo dia em Bay Hill e Windermere.',
        sanford:
          'Diagnóstico mecânico licenciado no condado Seminole, descontos Duke Energy e proteção contra tempestades.',
        'hunters-creek':
          'Reparo rápido, vedação de dutos com mastic e trocas com desconto OUC em Hunters Creek e Southchase.',
        'greater-orlando':
          'Plantão 24/7 nos condados de Orange, Osceola e Seminole com mais de 20 anos de excelência mecânica.',
      },
    },
    downloadsHub: {
      badge: 'Suíte Interativa de Documentos AcroForm',
      title: 'PDFs Executivos Preenchíveis e Planilhas HVAC',
      subtitleBeforeBrand:
        'Cada documento abaixo traz campos interativos, listas, caixas de seleção e assinaturas editáveis no Adobe Acrobat, Chrome, Edge, Preview e celulares — personalizados para',
      subtitleAfterLicense: '',
      downloadAppBtn: 'Baixe o App Móvel e Desktop Aqui',
      prefillTitle: 'Parâmetros Opcionais de Pré-Preenchimento ao Vivo (Aplicados Abaixo)',
      homeownerLabel: 'Nome do Cliente',
      homeownerPlaceholder: 'Opcional (deixe vazio para formulário em branco)',
      cityLabel: 'Cidade / Bairro',
      tonnageLabel: 'Capacidade (Toneladas)',
      seerLabel: 'SEER Atual',
      utilityLabel: 'Concessionária',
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
      pageSingular: 'PÁGINA',
      pagePlural: 'PÁGINAS',
      fillableBadge: 'PDF PREENCHÍVEL',
      downloadBtn: 'Baixar Preenchível',
      previewBtn: 'Visualizar',
      catalog: {
        'proposal-quote': {
          title: 'Proposta Bom / Melhor / Ideal e Planilha de Descontos',
          subtitle:
            'Proposta interativa de 2 páginas pré-calculada com crédito federal 25C de 30%, descontos OUC/Duke/KUA, economia em kWh e assinatura.',
          fieldsSummary: '28+ campos preenchíveis de texto, listas, seleção e assinatura',
        },
        'diagnostic-epa': {
          title: 'Relatório Técnico de Campo e Conformidade EPA 2026',
          subtitle:
            'Ficha técnica de 2 páginas cobrindo superaquecimento, subresfriamento, delta-T, estática, capacitor, checagem A2L e EPA 608.',
          fieldsSummary: '32+ campos preenchíveis de telemetria, segurança e EPA 608',
        },
        'equipment-passport': {
          title: 'Passaporte de Saúde do Equipamento e Garantia',
          subtitle:
            'Registro executivo de 1 página com modelo/série, medidas do filtro, URL NFC, tabela de 5 visitas e cobertura.',
          fieldsSummary: '30+ campos preenchíveis de especificação, histórico e garantia',
        },
        'comfort-club': {
          title: 'Contrato de Manutenção Preventiva Comfort Club',
          subtitle:
            'Adesão em 1 página e checklist semestral de 12 pontos com agendamento de filtros e atendimento prioritário no verão.',
          fieldsSummary: '24+ campos preenchíveis de plano, checklist 12 pontos e autorização',
        },
        'operator-playbook': {
          title: 'Playbook de Lançamento e Checklist do Operador HVAC',
          subtitle:
            'Manual prático de 2 páginas para Brand Studio, despacho Telnyx 24/7, Cofre Stripe/QuickBooks, adesivos NFC/QR e Google Play.',
          fieldsSummary: '26+ caixas preenchíveis de prontidão operacional e status',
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
