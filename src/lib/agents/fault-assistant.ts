import { getDecryptedVaultValues } from '@/lib/db/repository';

export interface FaultDiagnosticResult {
  source: 'oem-knowledge-base' | 'ai-assisted';
  matchedBrand: string;
  faultCode: string;
  probableCause: string;
  checklistSteps: string[];
  a2lSafetyNote: string | null;
}

interface OemFaultRule {
  keywords: RegExp;
  brand: string;
  code: string;
  cause: string;
  steps: string[];
  a2lNote: string | null;
}

const OEM_FAULT_RULES: OemFaultRule[] = [
  {
    keywords: /(a2l|r-454b|r454b|r-32|r32|leak sensor|mitigation|rds)/i,
    brand: '2026 A2L Refrigerant Mitigation Board (Carrier / Trane / Lennox / Rheem)',
    code: 'A2L-RDS-ACTIVE',
    cause: 'Refrigerant Detection System (RDS) sensed trace A2L vapor or sensor communication fault; blower forced to continuous circulation and compressor locked out.',
    steps: [
      'Do NOT bypass the RDS mitigation board; verify 24VAC harness continuity to evaporator coil sensor.',
      'Perform electronic A2L-rated leak check at TXV flare nuts, brazed stubs, and coil U-bends.',
      'Check sensor manufacture/calibration date; clear latch per OEM board reset after repair and log ounces in EPA 608 checklist.',
    ],
    a2lNote: '2026 EPA HFC Transition Compliance: System uses mildly flammable A2L refrigerant. Ensure spark-free recovery pump and ventilated mechanical closet.',
  },
  {
    keywords: /(e1|ec|41|carrier|25vna|infinity|communicating|inverter)/i,
    brand: 'Carrier / Bryant Infinity Variable-Speed',
    code: 'CODE-41 / INVERTER-COMM',
    cause: 'Blower motor over-amp, high static pressure (>0.80 IWC), or ABCD communicating bus drop between air handler and outdoor inverter.',
    steps: [
      'Measure total external static pressure across supply and return plenums; verify filter is clean and dampers open.',
      'Check green/yellow/white/red ABCD terminal voltage (12VDC pulsing comm signal).',
      'Inspect outdoor inverter board LED blink sequence and verify surge protector health after Orlando lightning.',
    ],
    a2lNote: null,
  },
  {
    keywords: /(float|drain|ss2|ez trap|water|condensate|24v open|blank)/i,
    brand: 'Universal Florida Air Handler Condensate Safety',
    code: 'CONDENSATE-FLOAT-OPEN',
    cause: 'Primary PVC condensate line algae blockage in humid Central Florida attic/closet tripped SS1/SS2 float switch, breaking 24V R/Y thermostat circuit.',
    steps: [
      'Check float switch continuity with multimeter and inspect auxiliary drain pan for standing water.',
      'Vacuum clear primary drain line from exterior termination, flush with warm water and pan tablet.',
      'Verify P-trap prime on negative-pressure air handler cabinet and confirm thermostat powers back on after 5-minute delay.',
    ],
    a2lNote: null,
  },
  {
    keywords: /(capacitor|humming|compressor|fan not spinning|trane|goodman|rheem|45\/5|35\/5)/i,
    brand: 'Trane / Rheem / Goodman Condenser',
    code: 'CAPACITOR-START-FAIL',
    cause: 'Weak or swollen dual-run capacitor causing compressor thermal overload trip or condenser fan stall during 95F+ ambient heat.',
    steps: [
      'Disconnect power and discharge capacitor safely; measure C-HERM and C-FAN microfarads under load or with meter.',
      'Replace if measured uF is >6% below nameplate rating; inspect contactor points for pitting from Florida ants/geckos.',
      'Measure compressor RLA and verify subcooling (target 9-12F TXV) once stabilized.',
    ],
    a2lNote: null,
  },
];

export async function queryFaultAssistant(params: {
  modelNumber?: string;
  query: string;
}): Promise<FaultDiagnosticResult> {
  const combined = `${params.modelNumber ?? ''} ${params.query}`;

  const matched =
    OEM_FAULT_RULES.find((r) => r.keywords.test(combined)) ??
    ({
      brand: params.modelNumber ? `OEM Unit (${params.modelNumber})` : 'Central Florida Split Heat Pump',
      code: 'STD-COOLING-TRIAGE',
      cause: 'Airflow restriction, low-voltage control interruption, or refrigerant charge/TXV imbalance under high Florida latent load.',
      steps: [
        'Verify 24VAC at R-C and call at Y1/Y2; inspect condensate float switch.',
        'Measure return/supply dry-bulb and wet-bulb delta-T (target 18-22F cooling) and static pressure (<0.60 IWC).',
        'Check superheat/subcooling against condenser charging chart and inspect capacitor microfarad tolerance.',
      ],
      a2lNote: null,
    } satisfies Omit<OemFaultRule, 'keywords'>);

  // If optional Diagnostic AI key is configured in Vault, enrich via OpenAI-compatible endpoint
  try {
    const vaultAi = await getDecryptedVaultValues('weather_ai');
    const apiKey = vaultAi.diagnosticAiApiKey?.trim();
    const endpoint = vaultAi.diagnosticAiEndpoint?.trim() || 'https://api.openai.com/v1';
    if (apiKey) {
      const res = await fetch(`${endpoint.replace(/\/$/, '')}/chat/completions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          temperature: 0.2,
          messages: [
            {
              role: 'system',
              content:
                'You are a master Florida HVAC technical manual assistant. Give concise, safe, step-by-step mechanical checks in plain JSON with keys probableCause and checklistSteps (array of 3 strings).',
            },
            {
              role: 'user',
              content: `Model: ${params.modelNumber || 'Unknown'}. Symptom/Code: ${params.query}`,
            },
          ],
        }),
        signal: AbortSignal.timeout(6000),
      });
      if (res.ok) {
        const json = (await res.json()) as { choices?: Array<{ message?: { content?: string } }> };
        const text = json.choices?.[0]?.message?.content;
        if (text) {
          return {
            source: 'ai-assisted',
            matchedBrand: matched.brand,
            faultCode: matched.code,
            probableCause: text.slice(0, 420),
            checklistSteps: matched.steps,
            a2lSafetyNote: matched.a2lNote,
          };
        }
      }
    }
  } catch {
    // Graceful fallback to built-in OEM knowledge base
  }

  return {
    source: 'oem-knowledge-base',
    matchedBrand: matched.brand,
    faultCode: matched.code,
    probableCause: matched.cause,
    checklistSteps: matched.steps,
    a2lSafetyNote: matched.a2lNote,
  };
}
