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
    brandTagline: '20+ Anos de Maestria Climatica en Orlando',
    navHomeowner: 'Propietario',
    navTech: 'Tecnico',
    navAdmin: 'Despacho',
    navNfcDemo: 'Pasaporte NFC',
    navDownloadApp: 'Descargar App',
    navPdfs: 'PDFs',
    navContractors: 'Para Contratistas',
    promoFallbackHeadline: 'Afinacion de Aire 95F por $69 | Hasta 30% Credito Fiscal Federal + Reembolsos OUC/Duke',
    promoFallbackCta: 'Reclamar $69',
    heroBadge: 'Condados de Orange, Osceola y Seminole | Emergencias 24/7',
    heroEmergencyBadge: 'Despacho de Emergencia 24/7',
    heroTerritoryOverlay: 'TERRITORIO LAKE NONA / GRAN ORLANDO',
    footerLicensed: 'Contratista Mecanico Licenciado',
    footerDirectory: 'Directorio de Asistente (llms.txt)',
    heroTitle: 'Aire Fresco Confiable Disenado para el Calor de Florida Central.',
    heroSubtitle:
      'Triaje de emergencia en 60 segundos, precios transparentes Bueno/Mejor/Optimo con hasta 30% de credito fiscal federal y despacho en vivo en Lake Nona, St. Cloud, Kissimmee, Winter Park, Dr. Phillips y Sanford.',
    heroCtaEmergency: 'Iniciar Triaje de Emergencia (60s)',
    heroCtaQuote: 'Calcular Cotizacion Transparente',
    heroCtaDownloadApp: 'Descarga la App Aqui',
    downloadAppTitle: 'Descarga la App Aqui',
    downloadAppSubtitle:
      'Instalala directamente en Android, iPhone, iPad o escritorio con un toque: modo tecnico sin senal en aticos, rastreo en vivo y despacho 24/7.',
    trustYears: '20+ Anos en Florida Central',
    trustCounties: 'Orange / Osceola / Seminole',
    trustLicense: 'Licencia FL CAC1821904 y EPA 608',
    triageTitle: 'Triaje de Emergencia en 60 Segundos',
    triageSubtitle: 'Seleccione el sintoma de su equipo para prioridad inmediata y opciones claras sin presion.',
    symptomNoCool: 'No Enfria / Aire Tibio',
    symptomWaterLeak: 'Fuga de Agua en Manejadora',
    symptomUnusualNoise: 'Ruido Inusual o Golpeteo',
    symptomThermostatBlank: 'Termostato Apagado',
    symptomMaintenance: 'Mantenimiento Preventivo',
    fieldFullName: 'Nombre Completo',
    fieldPhone: 'Telefono Movil (Alertas SMS)',
    fieldAddress: 'Direccion de la Propiedad',
    fieldCity: 'Ciudad / Vecindario',
    fieldZip: 'Codigo Postal (ZIP)',
    fieldUtility: 'Compania Electrica',
    fieldIndoorTemp: 'Temperatura Interior Actual (F)',
    fieldVulnerable: 'Bebes, adultos mayores o sensibilidad medica al calor en casa',
    fieldPhotoUpload: 'Subir Foto de Placa o Termostato (Opcional)',
    fieldNotes: 'Detalles adicionales (opcional)',
    submitTriage: 'Enviar y Ver Opciones de Precio',
    submitting: 'Procesando Despacho...',
    quoteSectionTitle: 'Opciones Transparentes: Bueno / Mejor / Optimo',
    quoteSectionSubtitle:
      'Comparacion directa con credito fiscal federal del 30%, reembolso electrico local y cuotas mensuales.',
    tierGood: 'BUENO — Reparacion Puntual',
    tierBetter: 'MEJOR — Proteccion Duradera',
    tierBest: 'OPTIMO — Inverter 18.5 SEER2',
    netPriceLabel: 'Inversion Neta Estimada',
    monthlyLabel: 'Cuota Mensual Estimada',
    federalCreditLabel: 'Credito Fiscal Federal 30%',
    utilityRebateLabel: 'Reembolso Electrico',
    mfgRebateLabel: 'Reembolso de Fabrica',
    trackerTitle: 'Rastreador de Despacho y Servicio Verificado',
    trackerSubtitle: 'Siga la llegada del tecnico, su licencia y las lecturas digitales de diagnostico.',
    trackerLookupPlaceholder: 'Codigo de Rastreo (ej. CC-A1B2C3)',
    trackerSearchBtn: 'Buscar',
    comfortTitle: 'Membresia Comfort Club Preventiva',
    comfortSubtitle: 'Dos revisiones anuales, recordatorios de filtros y despacho prioritario en olas de calor.',
    comfortJoinBtn: 'Activar Comfort Club',
    weatherHeatAdvisory: 'Aviso de Calor en Orlando: Turnos Prioritarios de Emergencia Abiertos',
    weatherStormAlert: 'Alerta Meteorologica Florida Central: Revise Protector contra Sobretensiones',
    weatherUnavailable: 'Clima NOAA no disponible temporalmente; tarifa estacional activa.',
    techTitle: 'Tableta de Campo para Tecnicos',
    techSubtitle: 'Despacho directo, registro digital sin conexion (EPA 2026) y asistente de codigos OEM.',
    adminTitle: 'Centro de Despacho y Operaciones',
    adminSubtitle: 'Resumen de flota, demanda por codigo postal, cola de aprobacion y boveda de credenciales.',
  },
  pt: {
    brandName: 'Central Florida Climate Craft',
    brandTagline: '20+ Anos de Maestria em Climatizacao em Orlando',
    navHomeowner: 'Cliente',
    navTech: 'Tecnico',
    navAdmin: 'Central',
    navNfcDemo: 'Passaporte NFC',
    navDownloadApp: 'Baixar App',
    navPdfs: 'PDFs',
    navContractors: 'Para Contratantes',
    promoFallbackHeadline: 'Revisao de Ar 95F por $69 | Ate 30% Credito Fiscal Federal + Descontos OUC/Duke',
    promoFallbackCta: 'Resgatar $69',
    heroBadge: 'Condados de Orange, Osceola e Seminole | Plantao 24/7',
    heroEmergencyBadge: 'Plantao de Emergencia 24/7',
    heroTerritoryOverlay: 'TERRITORIO LAKE NONA / GRANDE ORLANDO',
    footerLicensed: 'Empreiteiro Mecanico Licenciado',
    footerDirectory: 'Diretorio de Assistente (llms.txt)',
    heroTitle: 'Conforto Termico Projetado para o Calor da Florida Central.',
    heroSubtitle:
      'Triagem de emergencia em 60 segundos, orcamento transparente Bom/Melhor/Ideal com 30% de credito fiscal federal e despacho ao vivo em Lake Nona, St. Cloud, Kissimmee, Winter Park, Dr. Phillips e Sanford.',
    heroCtaEmergency: 'Iniciar Triagem de Emergencia (60s)',
    heroCtaQuote: 'Calcular Orcamento Transparente',
    heroCtaDownloadApp: 'Baixe o App Aqui',
    downloadAppTitle: 'Baixe o App Aqui',
    downloadAppSubtitle:
      'Instale direto no Android, iPhone, iPad ou computador com um toque — modo offline para tecnicos em sotao, rastreamento ao vivo e plantao 24/7.',
    trustYears: '20+ Anos na Florida Central',
    trustCounties: 'Orange / Osceola / Seminole',
    trustLicense: 'Licenca FL CAC1821904 e EPA 608',
    triageTitle: 'Triagem Rapida Sem Ar Frio (60s)',
    triageSubtitle: 'Escolha o sintoma do equipamento para prioridade imediata e opcoes claras sem pressao.',
    symptomNoCool: 'Nao Esta Gelando',
    symptomWaterLeak: 'Vazamento de Agua na Unidade Interna',
    symptomUnusualNoise: 'Barulho Incomum',
    symptomThermostatBlank: 'Termostato Apagado',
    symptomMaintenance: 'Revisao Preventiva',
    fieldFullName: 'Nome Completo',
    fieldPhone: 'Celular (Alertas SMS)',
    fieldAddress: 'Endereco do Imovel',
    fieldCity: 'Cidade / Bairro',
    fieldZip: 'CEP / ZIP Code',
    fieldUtility: 'Concessionaria de Energia',
    fieldIndoorTemp: 'Temperatura Interna Atual (F)',
    fieldVulnerable: 'Bebes, idosos ou sensibilidade medica ao calor na residencia',
    fieldPhotoUpload: 'Anexar Foto da Etiqueta ou Termostato (Opcional)',
    fieldNotes: 'Observacoes adicionais (opcional)',
    submitTriage: 'Solicitar Despacho e Ver Opcoes',
    submitting: 'Enviando Chamado...',
    quoteSectionTitle: 'Opcoes Transparentes: Bom / Melhor / Ideal',
    quoteSectionSubtitle:
      'Valores claros lado a lado com credito fiscal federal de 30%, desconto da concessionaria e parcelas mensais.',
    tierGood: 'BOM — Reparo Direto',
    tierBetter: 'MELHOR — Longevidade Total',
    tierBest: 'IDEAL — Inverter 18.5 SEER2',
    netPriceLabel: 'Investimento Liquido Estimado',
    monthlyLabel: 'Parcela Mensal Estimada',
    federalCreditLabel: 'Credito Fiscal Federal 30%',
    utilityRebateLabel: 'Desconto Concessionaria',
    mfgRebateLabel: 'Desconto Fabricante',
    trackerTitle: 'Rastreador de Despacho e Servico Verificado',
    trackerSubtitle: 'Acompanhe o tecnico a caminho, licenca profissional e leituras digitais.',
    trackerLookupPlaceholder: 'Codigo do Chamado (ex. CC-A1B2C3)',
    trackerSearchBtn: 'Rastrear',
    comfortTitle: 'Clube Comfort de Protecao Preventiva',
    comfortSubtitle: 'Duas revisoes anuais antes do pico de calor, lembretes de filtro e atendimento prioritario.',
    comfortJoinBtn: 'Ativar Comfort Club',
    weatherHeatAdvisory: 'Alerta de Calor em Orlando: Vagas Prioritarias de Emergencia Abertas',
    weatherStormAlert: 'Alerta de Tempestade Florida Central: Verifique Protecao Eletrica e Fixacao',
    weatherUnavailable: 'Feed NOAA indisponivel no momento; promocao sazonal ativa.',
    techTitle: 'Tablet de Campo do Tecnico',
    techSubtitle: 'Roteiro de despacho, checklist offline com registro EPA 2026 e assistente de codigos OEM.',
    adminTitle: 'Central de Despacho e Operacoes',
    adminSubtitle: 'Visao da frota, demanda por ZIP, fila de aprovacao e cofre de credenciais API.',
  },
};
