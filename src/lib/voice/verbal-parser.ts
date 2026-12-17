import type { UiLang } from '@/lib/i18n/dictionaries';
import type { UtilityProvider } from '@/lib/finance/money';

export interface ParsedVerbalDocFields {
  homeownerName?: string;
  propertyAddress?: string;
  city?: string;
  phone?: string;
  email?: string;
  tonnage?: '25' | '30' | '35' | '40' | '50';
  seer?: '10' | '12' | '14';
  utility?: UtilityProvider;
  detectedLang: UiLang;
  aiAutofill: true;
  matchedFields: string[];
  summary: string;
}

const CITY_MATCHERS: Array<{ pattern: RegExp; canonical: string }> = [
  { pattern: /\blake\s+nona\b/i, canonical: 'Lake Nona' },
  { pattern: /\b(?:st\.?|saint)\s+cloud\b/i, canonical: 'St. Cloud' },
  { pattern: /\bkissimmee\b/i, canonical: 'Kissimmee' },
  { pattern: /\bwinter\s+park\b/i, canonical: 'Winter Park' },
  { pattern: /\bdr\.?\s+phillips\b/i, canonical: 'Dr. Phillips' },
  { pattern: /\bsanford\b/i, canonical: 'Sanford' },
  { pattern: /\bhunters?\s+creek\b/i, canonical: 'Hunters Creek' },
  { pattern: /\bgreater\s+orlando\b|\borlando\b/i, canonical: 'Greater Orlando' },
];

export function detectRequestedLanguage(transcript: string, fallback: UiLang): UiLang {
  if (
    /\b(in\s+spanish|en\s+espa[nñ]ol|espa[nñ]ol|em\s+espanhol|spanish\s+pdf)\b/i.test(
      transcript
    )
  ) {
    return 'es';
  }
  if (
    /\b(in\s+portuguese|em\s+portugu[eê]s|portugu[eê]s|en\s+portugu[eé]s|portuguese\s+pdf)\b/i.test(
      transcript
    )
  ) {
    return 'pt';
  }
  if (/\b(in\s+english|en\s+ingl[eé]s|em\s+ingl[eê]s)\b/i.test(transcript)) {
    return 'en';
  }

  // Infer from clear native Spanish or Portuguese command cues if unambiguous
  if (/\b(llenar|cotizaci[oó]n|propietario|toneladas|direcci[oó]n|compa[nñ][ií]a)\b/i.test(transcript)) {
    return 'es';
  }
  if (/\b(preencher|or[cç]amento|endere[cç]o|cliente|concession[aá]ria|portugu[eê]s)\b/i.test(transcript)) {
    return 'pt';
  }

  return fallback;
}

export function parseVerbalDocumentCommand(
  transcript: string,
  fallbackLang: UiLang = 'en'
): ParsedVerbalDocFields {
  const clean = transcript.trim();
  const detectedLang = detectRequestedLanguage(clean, fallbackLang);
  const matchedFields: string[] = [];

  // Email extraction
  const emailMatch = clean.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i);
  const email = emailMatch?.[0]?.toLowerCase();
  if (email) matchedFields.push('email');

  // US Phone extraction -> formatted (XXX) XXX-XXXX
  const digitsMatch = clean.match(/(?:\+?1[\s.-]?)?\(?(\d{3})\)?[\s.-]?(\d{3})[\s.-]?(\d{4})/);
  const phone = digitsMatch
    ? `(${digitsMatch[1]}) ${digitsMatch[2]}-${digitsMatch[3]}`
    : undefined;
  if (phone) matchedFields.push('phone');

  // City match
  let city: string | undefined;
  for (const c of CITY_MATCHERS) {
    if (c.pattern.test(clean)) {
      city = c.canonical;
      matchedFields.push('city');
      break;
    }
  }

  // Property street address (e.g., "9420 Narcoossee Rd", "1420 Lakeshore Blvd")
  const addrMatch = clean.match(
    /\b(\d{2,5}\s+[A-Za-z0-9.\s]{2,28}?\s+(?:Rd|Road|St|Street|Ave|Avenue|Blvd|Boulevard|Dr|Drive|Ln|Lane|Ct|Court|Way|Cir|Circle|Pkwy|Parkway|Terr|Terrace|Trail|Trl)\.?)\b/i
  );
  const propertyAddress = addrMatch?.[1]?.replace(/\s+/g, ' ').trim();
  if (propertyAddress) matchedFields.push('propertyAddress');

  // Tonnage extraction
  let tonnage: ParsedVerbalDocFields['tonnage'];
  const tonMatch = clean.match(/\b(2\.5|3\.0|3\.5|4\.0|5\.0|2|3|4|5)\s*(?:-|\s)?(?:ton|tons|tonelada|toneladas)\b/i);
  if (tonMatch) {
    const val = Number(tonMatch[1]);
    if (val <= 2.5) tonnage = '25';
    else if (val <= 3.0) tonnage = '30';
    else if (val <= 3.5) tonnage = '35';
    else if (val <= 4.0) tonnage = '40';
    else tonnage = '50';
    matchedFields.push('tonnage');
  }

  // SEER extraction
  let seer: ParsedVerbalDocFields['seer'];
  const seerMatch = clean.match(/\b(10|12|14)\s*SEER\b/i);
  if (seerMatch) {
    seer = seerMatch[1] as '10' | '12' | '14';
    matchedFields.push('seer');
  }

  // Utility extraction
  let utility: UtilityProvider | undefined;
  if (/\bOUC\b|orlando\s+utilities/i.test(clean)) {
    utility = 'OUC';
    matchedFields.push('utility');
  } else if (/\bduke\b/i.test(clean)) {
    utility = 'Duke';
    matchedFields.push('utility');
  } else if (/\bKUA\b|kissimmee\s+utility/i.test(clean)) {
    utility = 'KUA';
    matchedFields.push('utility');
  }

  // Homeowner name (e.g., "for Maria Silva at ...", "para Carlos Gomez em ...")
  const nameMatch = clean.match(
    /(?:\b(?:for|client|homeowner|customer|para|cliente|propietario|nombre)\b)\s+([A-Za-zÀ-ÿ']+(?:\s+[A-Za-zÀ-ÿ']+){0,2}?)(?=\s+(?:at|on|in|en|em|with|con|com|\d)|$)/i
  );
  const candidateName = nameMatch?.[1]?.trim();
  const excludedNames = /^(spanish|english|portuguese|espanol|portugues|ingles|today|lake|st|winter|dr|kissimmee|sanford|orlando|ouc|duke|kua)$/i;
  const homeownerName =
    candidateName && !excludedNames.test(candidateName.split(' ')[0]) ? candidateName : undefined;
  if (homeownerName) matchedFields.push('homeownerName');

  const summary =
    detectedLang === 'es'
      ? `Documentos prellenados por voz en Espanol${homeownerName ? ` para ${homeownerName}` : ''}${city ? ` en ${city}` : ''}. Todos los PDF estan listos para descargar.`
      : detectedLang === 'pt'
        ? `Documentos preenchidos por voz em Portugues${homeownerName ? ` para ${homeownerName}` : ''}${city ? ` em ${city}` : ''}. Todos os PDFs estao prontos para baixar.`
        : `Voice fill applied in English${homeownerName ? ` for ${homeownerName}` : ''}${city ? ` in ${city}` : ''}. All five fillable PDFs are updated and ready to download.`;

  return {
    homeownerName,
    propertyAddress,
    city,
    phone,
    email,
    tonnage,
    seer,
    utility,
    detectedLang,
    aiAutofill: true,
    matchedFields,
    summary,
  };
}

export interface WalkthroughStop {
  id: string;
  title: string;
  route: string;
  text: string;
}

export const VOICE_WALKTHROUGH_STOPS: Record<UiLang, WalkthroughStop[]> = {
  en: [
    {
      id: 'hero',
      title: '1. Platform Overview & Dispatch Shield',
      route: '/',
      text: 'Welcome to Central Florida Climate Craft on hvac dot unykorn dot ai. This operating system turns missed calls, 60-second emergency triage, upfront repair quotes, and dispatch into one automated engine.',
    },
    {
      id: 'core3d',
      title: '2. Interactive 3D HVAC Diagnostic Core',
      route: '/#hvac-lifecycle',
      text: 'Our live three-dimensional diagnostic visualizer simulates real Central Florida conditions including 98-degree heatwaves, evaporator coil freeze-ups, condensate drain lockouts, capacitor faults, and hurricane surge protection.',
    },
    {
      id: 'app',
      title: '3. Install on Phone & Desktop + QR Launcher',
      route: '/#download-app',
      text: 'Homeowners and technicians can install the app in one tap right from this page or scan the live QR code, complete with offline attic mode and white-label Google Play readiness.',
    },
    {
      id: 'pdfs',
      title: '4. Trilingual & Verbal Auto-Fill PDFs',
      route: '/downloads',
      text: 'Open the Downloads hub to speak a client name, address, tonnage, or utility out loud. Our AI fills all five executive AcroForm PDFs in English, Spanish, or Portuguese under your active company brand.',
    },
    {
      id: 'admin',
      title: '5. Automated Back Office, Social & Email AI',
      route: '/admin',
      text: 'Inside the Admin Desk, Telnyx 24-7 voice and text, all six social media channels, email follow-ups, inbox triage, and physical NFC equipment stickers run autonomously through the owner approval queue.',
    },
    {
      id: 'signup',
      title: '6. Reserve Your Metro Territory',
      route: '/#operator-signup',
      text: 'Ready to launch your branch without per-technician seat fees? Run the integer revenue recovery calculator and claim your metro territory in sixty seconds.',
    },
  ],
  es: [
    {
      id: 'hero',
      title: '1. Vision General y Despacho 24/7',
      route: '/',
      text: 'Bienvenido a Central Florida Climate Craft en hvac punto unykorn punto ai. Este sistema convierte llamadas perdidas, triaje de emergencia en 60 segundos y cotizaciones claras en una sola operacion automatizada.',
    },
    {
      id: 'core3d',
      title: '2. Nucleo 3D Interactivo de Diagnostico',
      route: '/#hvac-lifecycle',
      text: 'Nuestro visualizador tridimensional simula condiciones reales de Florida Central: olas de calor de 98 grados, congelamiento de serpentin, drenaje tapado, falla de capacitor y proteccion contra tormentas.',
    },
    {
      id: 'app',
      title: '3. Instala la App en Celular y PC con QR',
      route: '/#download-app',
      text: 'Propietarios y tecnicos instalan la aplicacion en un toque aqui mismo o escaneando el codigo QR en vivo, con modo sin senal en aticos y compatibilidad Google Play.',
    },
    {
      id: 'pdfs',
      title: '4. PDFs Trilingues Llenados por Voz e IA',
      route: '/downloads',
      text: 'En el centro de descargas puedes dictar por voz el nombre, direccion, toneladas o compania electrica. La inteligencia artificial llena al instante los cinco PDFs en Espanol, Portugues o Ingles con tu marca.',
    },
    {
      id: 'admin',
      title: '5. Centro de Mando, Redes Sociales y Correo IA',
      route: '/admin',
      text: 'Desde el panel de despacho, la linea Telnyx 24/7, las seis redes sociales, secuencias de correo, respuestas de bandeja y stickers NFC operan de forma autonoma pasando por la cola de aprobacion del dueno.',
    },
    {
      id: 'signup',
      title: '6. Reserva Tu Territorio Metro',
      route: '/#operator-signup',
      text: 'Listo para lanzar sin tarifas por tecnico? Ajusta la calculadora de recuperacion de ingresos y reserva tu territorio en sesenta segundos.',
    },
  ],
  pt: [
    {
      id: 'hero',
      title: '1. Visao Geral e Despacho 24/7',
      route: '/',
      text: 'Bem-vindo a Central Florida Climate Craft em hvac ponto unykorn ponto ai. Este sistema transforma ligacoes perdidas, triagem de emergencia em 60 segundos e orcamentos claros em uma operacao automatizada.',
    },
    {
      id: 'core3d',
      title: '2. Nucleo 3D Interativo de Diagnostico',
      route: '/#hvac-lifecycle',
      text: 'Nosso visualizador em tres dimensoes simula condicoes reais da Florida Central como ondas de calor de 98 graus, serpentina congelada, dreno bloqueado, falha de capacitor e protecao contra tempestades.',
    },
    {
      id: 'app',
      title: '3. Instale o App no Celular e Desktop com QR',
      route: '/#download-app',
      text: 'Clientes e tecnicos instalam o aplicativo com um toque aqui mesmo ou pelo QR code ao vivo, com modo offline no sotao e pacote pronto para Google Play.',
    },
    {
      id: 'pdfs',
      title: '4. PDFs Trilingues Preenchidos por Voz e IA',
      route: '/downloads',
      text: 'Na central de downloads voce pode falar o nome do cliente, endereco, capacidade ou concessionaria. Nossa IA preenche todos os cinco PDFs em Portugues, Espanhol ou Ingles com a sua marca ativa.',
    },
    {
      id: 'admin',
      title: '5. Central Autonoma, Redes Sociais e E-mail IA',
      route: '/admin',
      text: 'No painel administrativo, a linha Telnyx 24/7, todas as seis redes sociais, e-mails automaticos e adesivos NFC funcionam de forma autonoma com fila de aprovacao em um clique.',
    },
    {
      id: 'signup',
      title: '6. Garanta Seu Territorio Metro',
      route: '/#operator-signup',
      text: 'Pronto para operar sem taxas por tecnico? Simule seus ganhos na calculadora exata e reserve seu territorio em sessenta segundos.',
    },
  ],
};

export function answerVoiceConciergeQuery(
  query: string,
  lang: UiLang,
  companyName = 'Central Florida Climate Craft'
): string {
  const q = query.toLowerCase();

  if (/pdf|document|fill|llenar|preencher|verbal|voice|habla|fale|epa|proposal|propuesta|proposta/.test(q)) {
    if (lang === 'es') {
      return `Todos los documentos en /downloads se generan en Espanol, Portugues o Ingles con la marca de ${companyName}. Puedes dictar por voz o activar el agente IA para rellenar todos los campos en un clic.`;
    }
    if (lang === 'pt') {
      return `Todos os documentos em /downloads sao gerados em Portugues, Espanhol ou Ingles com a marca de ${companyName}. Voce pode ditar por voz ou usar o agente IA para preencher todos os campos automaticamente.`;
    }
    return `Every PDF inside /downloads is generated in English, Spanish, or Portuguese under ${companyName}. You can speak details out loud or toggle AI Agent Auto-Fill to populate all five AcroForm PDFs immediately.`;
  }

  if (/social|email|correo|instagram|facebook|youtube|tiktok|linkedin|telnyx|tour|admin|despacho|central/.test(q)) {
    if (lang === 'es') {
      return 'En el panel /admin tienes el Tour Guiado de 6 pasos y la pestana Redes y Correo IA, donde conectas Telnyx, SMTP, Meta, Google Business, YouTube, TikTok y LinkedIn para automatizar campanas y respuestas con aprobacion en 1 clic.';
    }
    if (lang === 'pt') {
      return 'No painel /admin voce encontra o Tour Guiado de 6 passos e a aba Social e E-mail IA, conectando Telnyx, SMTP, Meta, Google Business, YouTube, TikTok e LinkedIn com fila de aprovacao em 1 clique.';
    }
    return 'Open /admin for the 6-step Interactive Guided Tour and the AI Social & Email tab. Once Telnyx, Meta, Google Business, YouTube, TikTok, LinkedIn, and SMTP/Resend are linked in your Vault, AI agents run campaigns and inbox replies into your Approval Queue.';
  }

  if (/price|pricing|cost|plan|precio|preco|299|599|1299|van|truck|tax|credit/.test(q)) {
    if (lang === 'es') {
      return 'Los planes son tarifa fija por sucursal sin cobro por tecnico: Sucursal Crecimiento $299 al mes hasta 3 camionetas, Flota Regional $599 hasta 15 camionetas, y Empresa Multi-Mercado $1,299 ilimitado. Incluye calculo del 30% credito fiscal federal.';
    }
    if (lang === 'pt') {
      return 'Os planos tem mensalidade fixa sem taxa por tecnico: Filial Crescimento $299 por mes ate 3 veiculos, Frota Regional $599 ate 15 veiculos e Empresa Multi-Mercado $1,299 ilimitado, incluindo calculo do credito fiscal de 30%.';
    }
    return 'Licensing is flat per branch with zero per-technician seat fees: Growth Branch is $299/mo up to 3 vans, Regional Fleet OS is $599/mo up to 15 vans, and Multi-Market Enterprise is $1,299/mo unlimited, including 30% Federal 25C tax credit math.';
  }

  if (/app|download|install|qr|iphone|android|descarga|baixar/.test(q)) {
    if (lang === 'es') {
      return 'Puedes descargar la app directamente en la seccion Descarga la App Aqui usando el boton de instalacion nativa o escaneando el codigo QR en tu celular.';
    }
    if (lang === 'pt') {
      return 'Voce pode baixar o app diretamente na secao Baixe o App Aqui pelo botao de instalacao nativa ou escaneando o QR code no celular.';
    }
    return 'Click Get App or scroll to Download the App Here for 1-tap Chrome/Android/Desktop installation, Safari iPhone Home Screen steps, and live phone QR codes for Homeowner, Field Tech, or Dispatch roles.';
  }

  if (lang === 'es') {
    return `${companyName} ofrece triaje de emergencia en 60 segundos, diagnosticos EPA 2026 sin senal, stickers NFC, PDFs rellenables por voz e IA, y automatizacion total en Espanol, Portugues e Ingles.`;
  }
  if (lang === 'pt') {
    return `${companyName} oferece triagem de emergencia em 60 segundos, diagnostico EPA 2026 offline, adesivos NFC, PDFs preenchidos por voz e IA, e automacao completa em Portugues, Espanhol e Ingles.`;
  }
  return `${companyName} unites 60-second no-cool triage, offline EPA 2026 Field Tech tablets, NFC air-handler passports, voice-filled trilingual PDFs, and AI social, email, and Telnyx automation in one platform.`;
}
