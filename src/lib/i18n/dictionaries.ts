export type UiLang = 'en' | 'es' | 'pt';

export interface Dictionary {
  brandName: string;
  brandTagline: string;
  navHomeowner: string;
  navTech: string;
  navAdmin: string;
  navNfcDemo: string;
  navDownloadApp: string;
  navPdfs: string;
  navContractors: string;
  promoFallbackHeadline: string;
  promoFallbackCta: string;
  heroBadge: string;
  heroEmergencyBadge: string;
  heroTerritoryOverlay: string;
  footerLicensed: string;
  footerDirectory: string;
  heroTitle: string;
  heroSubtitle: string;
  heroCtaEmergency: string;
  heroCtaQuote: string;
  heroCtaDownloadApp: string;
  downloadAppTitle: string;
  downloadAppSubtitle: string;
  trustYears: string;
  trustCounties: string;
  trustLicense: string;
  triageTitle: string;
  triageSubtitle: string;
  symptomNoCool: string;
  symptomWaterLeak: string;
  symptomUnusualNoise: string;
  symptomThermostatBlank: string;
  symptomMaintenance: string;
  fieldFullName: string;
  fieldPhone: string;
  fieldAddress: string;
  fieldCity: string;
  fieldZip: string;
  fieldUtility: string;
  fieldIndoorTemp: string;
  fieldVulnerable: string;
  fieldPhotoUpload: string;
  fieldNotes: string;
  submitTriage: string;
  submitting: string;
  quoteSectionTitle: string;
  quoteSectionSubtitle: string;
  tierGood: string;
  tierBetter: string;
  tierBest: string;
  netPriceLabel: string;
  monthlyLabel: string;
  federalCreditLabel: string;
  utilityRebateLabel: string;
  mfgRebateLabel: string;
  trackerTitle: string;
  trackerSubtitle: string;
  trackerLookupPlaceholder: string;
  trackerSearchBtn: string;
  comfortTitle: string;
  comfortSubtitle: string;
  comfortJoinBtn: string;
  weatherHeatAdvisory: string;
  weatherStormAlert: string;
  weatherUnavailable: string;
  techTitle: string;
  techSubtitle: string;
  adminTitle: string;
  adminSubtitle: string;
}

export const DICTIONARIES: Record<UiLang, Dictionary> = {
  en: {
    brandName: 'Central Florida Climate Craft',
    brandTagline: '20+ Years of Greater Orlando Climate Mastery',
    navHomeowner: 'Homeowner',
    navTech: 'Field Tech',
    navAdmin: 'Dispatch Desk',
    navNfcDemo: 'NFC Passport',
    navDownloadApp: 'Get App',
    navPdfs: 'PDFs',
    navContractors: 'For Contractors',
    promoFallbackHeadline: '95F Heatwave AC Precision Tune-Up $69 | Up to 30% Federal Tax Credit + OUC/Duke Rebates',
    promoFallbackCta: 'Claim $69 Tune-Up',
    heroBadge: 'Orange, Osceola & Seminole Counties | 24/7 Emergency Dispatch',
    heroEmergencyBadge: '24/7 Emergency Dispatch',
    heroTerritoryOverlay: 'LAKE NONA / GREATER ORLANDO SERVICE TERRITORY',
    footerLicensed: 'Licensed Mechanical Contractor',
    footerDirectory: 'Assistant Directory (llms.txt)',
    heroTitle: 'Cool-Air Sanctuary Engineered for Central Florida Heat.',
    heroSubtitle:
      '60-second emergency triage, repair-first Good/Better/Best pricing with 30% federal tax credits, and live technician dispatch across St. Cloud, Lake Nona, Kissimmee, Winter Park, Dr. Phillips, and Sanford.',
    heroCtaEmergency: 'Start 60-Second No-Cool Triage',
    heroCtaQuote: 'Build Upfront Repair / System Quote',
    heroCtaDownloadApp: 'Download the App Here',
    downloadAppTitle: 'Download the App Here',
    downloadAppSubtitle:
      'Install directly on Android, iPhone, iPad, or desktop in one tap — with offline attic field-tech mode, live dispatch tracking, and instant emergency intake.',
    trustYears: '20+ Years Central FL Craft',
    trustCounties: 'Orange / Osceola / Seminole',
    trustLicense: 'FL Licensed CAC1821904 & EPA 608',
    triageTitle: '60-Second No-Cool Emergency Triage',
    triageSubtitle: 'Select what your system is doing for instant dispatch priority and transparent upfront options.',
    symptomNoCool: 'Not Blowing Cold',
    symptomWaterLeak: 'Water Leaking from Air Handler',
    symptomUnusualNoise: 'Unusual Noise / Rattling',
    symptomThermostatBlank: 'Thermostat Screen Blank',
    symptomMaintenance: 'Seasonal Precision Tune-Up',
    fieldFullName: 'Homeowner / Contact Name',
    fieldPhone: 'Mobile Phone (SMS Alerts)',
    fieldAddress: 'Street Address',
    fieldCity: 'City / Neighborhood',
    fieldZip: 'ZIP Code',
    fieldUtility: 'Electric Utility',
    fieldIndoorTemp: 'Current Indoor Temp (F)',
    fieldVulnerable: 'Infants, seniors, or medical heat sensitivity in home',
    fieldPhotoUpload: 'Attach Data Plate or Thermostat Photo (Optional)',
    fieldNotes: 'Additional details (optional)',
    submitTriage: 'Dispatch & Generate Upfront Options',
    submitting: 'Routing Dispatch...',
    quoteSectionTitle: 'Repair-First Upfront Good / Better / Best Options',
    quoteSectionSubtitle:
      'Side-by-side transparent pricing with automatic 30% Federal 25C tax credit, utility rebate, and monthly financing math.',
    tierGood: 'GOOD — Targeted Repair',
    tierBetter: 'BETTER — Longevity Package',
    tierBest: 'BEST — 18.5 SEER2 Inverter',
    netPriceLabel: 'Estimated Net Investment',
    monthlyLabel: 'Estimated Monthly Plan',
    federalCreditLabel: '30% Federal 25C Tax Credit',
    utilityRebateLabel: 'Utility Rebate',
    mfgRebateLabel: 'Manufacturer Rebate',
    trackerTitle: 'Live Dispatch & Verified Service Tracker',
    trackerSubtitle: 'Follow your technician route, license badge, and digital diagnostic readings in real time.',
    trackerLookupPlaceholder: 'Enter Tracking Code (e.g. CC-A1B2C3)',
    trackerSearchBtn: 'Track Job',
    comfortTitle: 'Comfort Club Preventive Protection',
    comfortSubtitle:
      'Bi-annual precision tune-ups before peak Orlando summer heat, automated filter reminders, and priority emergency routing.',
    comfortJoinBtn: 'Activate Comfort Club',
    weatherHeatAdvisory: 'Orlando Heat Advisory Active: Priority No-Cool Emergency Slots Open',
    weatherStormAlert: 'Central FL Severe Weather Alert: Verify HVAC Surge & Hurricane Tie-Downs',
    weatherUnavailable: 'Live NOAA weather unavailable; seasonal Central Florida tune-up pricing active.',
    techTitle: 'Field Technician Command Tablet',
    techSubtitle: 'Big-button dispatch routing, offline-capable diagnostic & 2026 EPA refrigerant logging, and OEM fault lookup.',
    adminTitle: 'Back-Office Dispatch & Operations Desk',
    adminSubtitle: 'Live fleet overview, boom-era ZIP demand, approval queue, and encrypted Connections & Keys Vault.',
  },
  es: {
    brandName: 'Central Florida Climate Craft',
    brandTagline: '20+ Años de Maestría Climática en Orlando',
    navHomeowner: 'Propietario',
    navTech: 'Técnico',
    navAdmin: 'Despacho',
    navNfcDemo: 'Pasaporte NFC',
    navDownloadApp: 'Descargar App',
    navPdfs: 'PDFs',
    navContractors: 'Para Contratistas',
    promoFallbackHeadline: 'Afinación de Aire 95F por $69 | Hasta 30% Crédito Fiscal Federal + Reembolsos OUC/Duke',
    promoFallbackCta: 'Reclamar $69',
    heroBadge: 'Condados de Orange, Osceola y Seminole | Emergencias 24/7',
    heroEmergencyBadge: 'Despacho de Emergencia 24/7',
    heroTerritoryOverlay: 'TERRITORIO LAKE NONA / GRAN ORLANDO',
    footerLicensed: 'Contratista Mecánico Licenciado',
    footerDirectory: 'Directorio de Asistente (llms.txt)',
    heroTitle: 'Aire Fresco Confiable Diseñado para el Calor de Florida Central.',
    heroSubtitle:
      'Triaje de emergencia en 60 segundos, precios transparentes Bueno/Mejor/Óptimo con hasta 30% de crédito fiscal federal y despacho en vivo en Lake Nona, St. Cloud, Kissimmee, Winter Park, Dr. Phillips y Sanford.',
    heroCtaEmergency: 'Iniciar Triaje de Emergencia (60s)',
    heroCtaQuote: 'Calcular Cotización Transparente',
    heroCtaDownloadApp: 'Descarga la App Aquí',
    downloadAppTitle: 'Descarga la App Aquí',
    downloadAppSubtitle:
      'Instálala directamente en Android, iPhone, iPad o escritorio con un toque: modo técnico sin señal en áticos, rastreo en vivo y despacho 24/7.',
    trustYears: '20+ Años en Florida Central',
    trustCounties: 'Orange / Osceola / Seminole',
    trustLicense: 'Licencia FL CAC1821904 y EPA 608',
    triageTitle: 'Triaje de Emergencia en 60 Segundos',
    triageSubtitle: 'Seleccione el síntoma de su equipo para prioridad inmediata y opciones claras sin presión.',
    symptomNoCool: 'No Enfría / Aire Tibio',
    symptomWaterLeak: 'Fuga de Agua en Manejadora',
    symptomUnusualNoise: 'Ruido Inusual o Golpeteo',
    symptomThermostatBlank: 'Termostato Apagado',
    symptomMaintenance: 'Mantenimiento Preventivo',
    fieldFullName: 'Nombre Completo',
    fieldPhone: 'Teléfono Móvil (Alertas SMS)',
    fieldAddress: 'Dirección de la Propiedad',
    fieldCity: 'Ciudad / Vecindario',
    fieldZip: 'Código Postal (ZIP)',
    fieldUtility: 'Compañía Eléctrica',
    fieldIndoorTemp: 'Temperatura Interior Actual (F)',
    fieldVulnerable: 'Bebés, adultos mayores o sensibilidad médica al calor en casa',
    fieldPhotoUpload: 'Subir Foto de Placa o Termostato (Opcional)',
    fieldNotes: 'Detalles adicionales (opcional)',
    submitTriage: 'Enviar y Ver Opciones de Precio',
    submitting: 'Procesando Despacho...',
    quoteSectionTitle: 'Opciones Transparentes: Bueno / Mejor / Óptimo',
    quoteSectionSubtitle:
      'Comparación directa con crédito fiscal federal del 30%, reembolso eléctrico local y cuotas mensuales.',
    tierGood: 'BUENO — Reparación Puntual',
    tierBetter: 'MEJOR — Protección Duradera',
    tierBest: 'ÓPTIMO — Inverter 18.5 SEER2',
    netPriceLabel: 'Inversión Neta Estimada',
    monthlyLabel: 'Cuota Mensual Estimada',
    federalCreditLabel: 'Crédito Fiscal Federal 30%',
    utilityRebateLabel: 'Reembolso Eléctrico',
    mfgRebateLabel: 'Reembolso de Fábrica',
    trackerTitle: 'Rastreador de Despacho y Servicio Verificado',
    trackerSubtitle: 'Siga la llegada del técnico, su licencia y las lecturas digitales de diagnóstico.',
    trackerLookupPlaceholder: 'Código de Rastreo (ej. CC-A1B2C3)',
    trackerSearchBtn: 'Buscar',
    comfortTitle: 'Membresía Comfort Club Preventiva',
    comfortSubtitle: 'Dos revisiones anuales, recordatorios de filtros y despacho prioritario en olas de calor.',
    comfortJoinBtn: 'Activar Comfort Club',
    weatherHeatAdvisory: 'Aviso de Calor en Orlando: Turnos Prioritarios de Emergencia Abiertos',
    weatherStormAlert: 'Alerta Meteorológica Florida Central: Revise Protector contra Sobretensiones',
    weatherUnavailable: 'Clima NOAA no disponible temporalmente; tarifa estacional activa.',
    techTitle: 'Tableta de Campo para Técnicos',
    techSubtitle: 'Despacho directo, registro digital sin conexión (EPA 2026) y asistente de códigos OEM.',
    adminTitle: 'Centro de Despacho y Operaciones',
    adminSubtitle: 'Resumen de flota, demanda por código postal, cola de aprobación y bóveda de credenciales.',
  },
  pt: {
    brandName: 'Central Florida Climate Craft',
    brandTagline: '20+ Anos de Maestria em Climatização em Orlando',
    navHomeowner: 'Cliente',
    navTech: 'Técnico',
    navAdmin: 'Central',
    navNfcDemo: 'Passaporte NFC',
    navDownloadApp: 'Baixar App',
    navPdfs: 'PDFs',
    navContractors: 'Para Contratantes',
    promoFallbackHeadline: 'Revisão de Ar 95F por $69 | Até 30% Crédito Fiscal Federal + Descontos OUC/Duke',
    promoFallbackCta: 'Resgatar $69',
    heroBadge: 'Condados de Orange, Osceola e Seminole | Plantão 24/7',
    heroEmergencyBadge: 'Plantão de Emergência 24/7',
    heroTerritoryOverlay: 'TERRITÓRIO LAKE NONA / GRANDE ORLANDO',
    footerLicensed: 'Empreiteiro Mecânico Licenciado',
    footerDirectory: 'Diretório de Assistente (llms.txt)',
    heroTitle: 'Conforto Térmico Projetado para o Calor da Flórida Central.',
    heroSubtitle:
      'Triagem de emergência em 60 segundos, orçamento transparente Bom/Melhor/Ideal com 30% de crédito fiscal federal e despacho ao vivo em Lake Nona, St. Cloud, Kissimmee, Winter Park, Dr. Phillips e Sanford.',
    heroCtaEmergency: 'Iniciar Triagem de Emergência (60s)',
    heroCtaQuote: 'Calcular Orçamento Transparente',
    heroCtaDownloadApp: 'Baixe o App Aqui',
    downloadAppTitle: 'Baixe o App Aqui',
    downloadAppSubtitle:
      'Instale direto no Android, iPhone, iPad ou computador com um toque — modo offline para técnicos em sótão, rastreamento ao vivo e plantão 24/7.',
    trustYears: '20+ Anos na Flórida Central',
    trustCounties: 'Orange / Osceola / Seminole',
    trustLicense: 'Licença FL CAC1821904 e EPA 608',
    triageTitle: 'Triagem Rápida Sem Ar Frio (60s)',
    triageSubtitle: 'Escolha o sintoma do equipamento para prioridade imediata e opções claras sem pressão.',
    symptomNoCool: 'Não Está Gelando',
    symptomWaterLeak: 'Vazamento de Água na Unidade Interna',
    symptomUnusualNoise: 'Barulho Incomum',
    symptomThermostatBlank: 'Termostato Apagado',
    symptomMaintenance: 'Revisão Preventiva',
    fieldFullName: 'Nome Completo',
    fieldPhone: 'Celular (Alertas SMS)',
    fieldAddress: 'Endereço do Imóvel',
    fieldCity: 'Cidade / Bairro',
    fieldZip: 'CEP / Código ZIP',
    fieldUtility: 'Concessionária de Energia',
    fieldIndoorTemp: 'Temperatura Interna Atual (F)',
    fieldVulnerable: 'Bebês, idosos ou sensibilidade médica ao calor na residência',
    fieldPhotoUpload: 'Anexar Foto da Etiqueta ou Termostato (Opcional)',
    fieldNotes: 'Observações adicionais (opcional)',
    submitTriage: 'Solicitar Despacho e Ver Opções',
    submitting: 'Enviando Chamado...',
    quoteSectionTitle: 'Opções Transparentes: Bom / Melhor / Ideal',
    quoteSectionSubtitle:
      'Valores claros lado a lado com crédito fiscal federal de 30%, desconto da concessionária e parcelas mensais.',
    tierGood: 'BOM — Reparo Direto',
    tierBetter: 'MELHOR — Longevidade Total',
    tierBest: 'IDEAL — Inverter 18.5 SEER2',
    netPriceLabel: 'Investimento Líquido Estimado',
    monthlyLabel: 'Parcela Mensal Estimada',
    federalCreditLabel: 'Crédito Fiscal Federal 30%',
    utilityRebateLabel: 'Desconto Concessionária',
    mfgRebateLabel: 'Desconto Fabricante',
    trackerTitle: 'Rastreador de Despacho e Serviço Verificado',
    trackerSubtitle: 'Acompanhe o técnico a caminho, licença profissional e leituras digitais.',
    trackerLookupPlaceholder: 'Código do Chamado (ex. CC-A1B2C3)',
    trackerSearchBtn: 'Rastrear',
    comfortTitle: 'Clube Comfort de Proteção Preventiva',
    comfortSubtitle: 'Duas revisões anuais antes do pico de calor, lembretes de filtro e atendimento prioritário.',
    comfortJoinBtn: 'Ativar Comfort Club',
    weatherHeatAdvisory: 'Alerta de Calor em Orlando: Vagas Prioritárias de Emergência Abertas',
    weatherStormAlert: 'Alerta de Tempestade Flórida Central: Verifique Proteção Elétrica e Fixação',
    weatherUnavailable: 'Feed NOAA indisponível no momento; promoção sazonal ativa.',
    techTitle: 'Tablet de Campo do Técnico',
    techSubtitle: 'Roteiro de despacho, checklist offline com registro EPA 2026 e assistente de códigos OEM.',
    adminTitle: 'Central de Despacho e Operações',
    adminSubtitle: 'Visão da frota, demanda por ZIP, fila de aprovação e cofre de credenciais API.',
  },
};
