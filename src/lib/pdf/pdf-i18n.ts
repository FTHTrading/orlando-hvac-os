import type { UiLang } from '@/lib/i18n/dictionaries';

export interface PdfLangCopy {
  docSuffix: string;
  proposal: {
    metaTitle: string;
    metaSubject: string;
    p1Badge: string;
    p1Title: string;
    p1Subtitle: string;
    s1: string;
    s2: string;
    optionTags: [string, string, string];
    p2Badge: string;
    p2Title: string;
    p2Subtitle: string;
    s3: string;
    s4: string;
    s5: string;
  };
  diagnostic: {
    metaTitle: string;
    metaSubject: string;
    p1Badge: string;
    p1Title: string;
    p1Subtitle: string;
    s1: string;
    s2: string;
    s3: string;
    p2Badge: string;
    p2Title: string;
    p2Subtitle: string;
    s4: string;
    s5: string;
    s6: string;
  };
  passport: {
    metaTitle: string;
    metaSubject: string;
    p1Badge: string;
    p1Title: string;
    p1Subtitle: string;
    s1: string;
    s2: string;
  };
  comfortClub: {
    metaTitle: string;
    metaSubject: string;
    p1Badge: string;
    p1Title: string;
    p1Subtitle: string;
    s1: string;
    s2: string;
    s3: string;
    s4: string;
  };
  operatorPlaybook: {
    metaTitle: string;
    metaSubject: string;
    p1Badge: string;
    p1Title: string;
    p1Subtitle: string;
    s1: string;
    s2: string;
    s3: string;
    p2Badge: string;
    p2Title: string;
    p2Subtitle: string;
    s4: string;
  };
  aiDefaults: {
    homeownerName: string;
    propertyAddress: string;
    phone: string;
    techName: string;
    epaCert: string;
    modelNumber: string;
    serialNumber: string;
    propScopeNotes: string;
    diagFindings: string;
    diagRecommendations: string;
    logWorkPerformed: string[];
    preferredLangLabel: string;
    signaturePlaceholder: string;
  };
}

export const PDF_I18N: Record<UiLang, PdfLangCopy> = {
  en: {
    docSuffix: '',
    proposal: {
      metaTitle: 'Good / Better / Best HVAC Proposal & Rebate Worksheet',
      metaSubject: 'Central Florida Repair-First Proposal and 30% Federal Tax Credit Summary',
      p1Badge: 'PROPOSAL WORKSHEET',
      p1Title: 'Repair-First Good / Better / Best Options & Rebate Summary',
      p1Subtitle:
        'Transparent side-by-side pricing engineered for Central Florida cooling runtime and utility incentives.',
      s1: '1. Homeowner, Property & System Profile',
      s2: '2. Side-by-Side Upfront Pricing Options (Fillable & Editable)',
      optionTags: ['OPTION A - GOOD', 'OPTION B - BETTER', 'OPTION C - BEST'],
      p2Badge: 'INCENTIVES & SIGN-OFF',
      p2Title: 'Incentive Breakdown, Hurricane Compliance & Customer Authorization',
      p2Subtitle: 'Complete or adjust optional upgrades, payment preference, and sign-off below.',
      s3: '3. 2026 Tax Credit, Utility Rebate & Code Compliance Checklist',
      s4: '4. Scope Notes & Payment / Financing Selection',
      s5: '5. Homeowner & Master Technician Authorization',
    },
    diagnostic: {
      metaTitle: 'Field Diagnostic & EPA 2026 Refrigerant Compliance Report',
      metaSubject: 'HVAC Telemetry, Airflow, Electrical & EPA Section 608 Log',
      p1Badge: 'FIELD DIAGNOSTIC',
      p1Title: 'Digital HVAC Diagnostic & Airflow Verification Report',
      p1Subtitle:
        'Precision superheat, subcooling, delta-T, static pressure, and electrical safety record.',
      s1: '1. Job Site, Equipment & Technician Credentials',
      s2: '2. Refrigeration Circuit & Airflow Telemetry Readings',
      s3: '3. Mechanical, Condensate & Surge Protection Inspection',
      p2Badge: 'EPA 608 / A2L LOG',
      p2Title: 'EPA Section 608 Refrigerant & 2026 A2L Safety Compliance Log',
      p2Subtitle:
        'Supports R-454B, R-32, R-410A, and legacy R-22 recovery, charging, and leak-check tracking.',
      s4: '4. 2026 HFC Transition & Refrigerant Cylinder Log',
      s5: '5. Technician Diagnostic Findings & Homeowner Recommendations',
      s6: '6. Final Verification & Customer Acknowledgment',
    },
    passport: {
      metaTitle: 'Equipment Health Passport & Warranty Certificate',
      metaSubject: 'Permanent Residential Air Handler and Condenser Specification Record',
      p1Badge: 'HEALTH PASSPORT',
      p1Title: 'Equipment Health Passport & Protection Certificate',
      p1Subtitle:
        'Attach inside air-handler closet or file with home closing records for instant warranty & NFC lookup.',
      s1: '1. Registered HVAC System Specifications',
      s2: '2. Verified Bi-Annual Service & Filter Replacement Log',
    },
    comfortClub: {
      metaTitle: 'Comfort Club Preventive Maintenance Agreement',
      metaSubject: 'Central Florida Bi-Annual Precision Tune-Up and Filter Plan',
      p1Badge: 'COMFORT CLUB',
      p1Title: 'Comfort Club Preventive Maintenance Agreement',
      p1Subtitle:
        'Bi-annual Central Florida cooling tune-ups, filter reminders, and priority heatwave emergency dispatch.',
      s1: '1. Homeowner Enrollment & Filter Specifications',
      s2: '2. Select Membership Plan Tier',
      s3: '3. 12-Point Central Florida Precision Tune-Up Checklist',
      s4: '4. Scheduling & Member Authorization',
    },
    operatorPlaybook: {
      metaTitle: 'HVAC Operator Launch Playbook & Setup Workbook',
      metaSubject: 'Complete Deployment, API Vault, NFC Provisioning and Play Store Checklist',
      p1Badge: 'LAUNCH PLAYBOOK',
      p1Title: 'Operator Launch Playbook & Production Readiness Workbook',
      p1Subtitle: 'Step-by-step go-live checklist for deploying a Central Florida HVAC branch.',
      s1: '1. Branch Identity & Cloud Environment Verification',
      s2: '2. Connections & Keys Vault Onboarding Checklist (/admin)',
      s3: '3. Physical NFC & Printable QR Sticker Rollout',
      p2Badge: 'AGENTS & PLAY STORE',
      p2Title: 'Autonomous Agents, Social/Email & Google Play Release Checklist',
      p2Subtitle: 'Verification tasks for 24/7 AI triage, email/social staging, and mobile apps.',
      s4: '4. Autonomous Agents & Google Play Store Checklist',
    },
    aiDefaults: {
      homeownerName: 'Valued Central FL Homeowner',
      propertyAddress: '9420 Narcoossee Rd, Lake Nona',
      phone: '(407) 555-0148',
      techName: 'Carlos Mendez (Lead Master Tech)',
      epaCert: 'EPA-608-UNIV-84920',
      modelNumber: '25VNA848A003',
      serialNumber: '3824E19482',
      propScopeNotes:
        'AI Pre-Fill Complete: Verified 0.48 IWC total static pressure, 20.1F delta-T cooling split, hurricane tie-down pad & dedicated surge shield.',
      diagFindings:
        'AI Pre-Fill Complete: Measured 11.8F superheat and 10.4F subcooling at steady state; flushed primary condensate drain and verified SS2 float cutoff.',
      diagRecommendations:
        'Enroll in bi-annual Comfort Club maintenance and replace MERV-13 media filter every 90 days before peak Orlando summer heat.',
      logWorkPerformed: [
        'Spring Precision Tune-Up + Drain Flush + Capacitor Test OK',
        'Pre-Summer Inverter Subcooling Trim & Filter Replacement',
        'Hurricane Surge Shield Inspection & Coil Wash',
        'Fall Heating Heat-Strip / Defrost Calibration',
        'Annual Air-Handler Seal Audit & Airflow Check',
      ],
      preferredLangLabel: 'English',
      signaturePlaceholder: 'Verified Digital Pre-Approval',
    },
  },
  es: {
    docSuffix: '-ES',
    proposal: {
      metaTitle: 'Propuesta Bueno / Mejor / Optimo y Hoja de Reembolsos HVAC',
      metaSubject: 'Propuesta de Reparacion y Resumen de Credito Fiscal Federal 30%',
      p1Badge: 'PROPUESTA HVAC',
      p1Title: 'Opciones Claras Bueno / Mejor / Optimo y Resumen de Reembolsos',
      p1Subtitle:
        'Precios transparentes lado a lado disenados para el clima de Florida Central e incentivos.',
      s1: '1. Perfil del Propietario, Propiedad y Equipo HVAC',
      s2: '2. Opciones de Inversion Lado a Lado (Formulario Rellenable)',
      optionTags: ['OPCION A - BUENO', 'OPCION B - MEJOR', 'OPCION C - OPTIMO'],
      p2Badge: 'INCENTIVOS Y FIRMA',
      p2Title: 'Desglose de Incentivos, Norma Antihuracanes y Autorizacion',
      p2Subtitle: 'Complete o ajuste mejoras opcionales, forma de pago y firma abajo.',
      s3: '3. Credito Fiscal 2026, Reembolso Electrico y Lista de Codigo',
      s4: '4. Notas del Alcance y Seleccion de Pago / Financiamiento',
      s5: '5. Autorizacion del Propietario y Tecnico Master',
    },
    diagnostic: {
      metaTitle: 'Reporte de Diagnostico de Campo y Cumplimiento EPA 2026',
      metaSubject: 'Telemetria HVAC, Flujo de Aire, Seguridad y Registro EPA 608',
      p1Badge: 'DIAGNOSTICO CAMPO',
      p1Title: 'Reporte Digital de Diagnostico HVAC y Verificacion de Flujo',
      p1Subtitle:
        'Registro exacto de recalentamiento, subenfriamiento, delta-T, presion estatica y seguridad.',
      s1: '1. Sitio de Trabajo, Equipo y Credenciales del Tecnico',
      s2: '2. Lecturas de Circuito de Refrigeracion y Flujo de Aire',
      s3: '3. Inspeccion Mecanica, Drenaje de Condensado y Supresor',
      p2Badge: 'BITACORA EPA / A2L',
      p2Title: 'Registro EPA Seccion 608 y Seguridad A2L 2026',
      p2Subtitle:
        'Soporta R-454B, R-32, R-410A y R-22 con trazabilidad de recuperacion, carga y fugas.',
      s4: '4. Transicion HFC 2026 y Control de Cilindro de Refrigerante',
      s5: '5. Hallazgos del Tecnico y Recomendaciones para el Hogar',
      s6: '6. Verificacion Final y Conformidad del Propietario',
    },
    passport: {
      metaTitle: 'Pasaporte de Salud del Equipo y Certificado de Garantia',
      metaSubject: 'Registro Permanente de Especificaciones de Manejadora y Condensador',
      p1Badge: 'PASAPORTE HVAC',
      p1Title: 'Pasaporte de Salud del Equipo y Certificado de Proteccion',
      p1Subtitle:
        'Colocar en el closet de la manejadora para consulta instantanea de garantia y NFC.',
      s1: '1. Especificaciones Registradas del Sistema HVAC',
      s2: '2. Historial Verificado de Servicio Semestral y Filtros',
    },
    comfortClub: {
      metaTitle: 'Acuerdo de Mantenimiento Preventivo Comfort Club',
      metaSubject: 'Plan Semestral de Afinacion de Precision y Filtros en Florida Central',
      p1Badge: 'COMFORT CLUB',
      p1Title: 'Acuerdo de Mantenimiento Preventivo Comfort Club',
      p1Subtitle:
        'Dos afinaciones al ano, recordatorios de filtros y despacho prioritario en olas de calor.',
      s1: '1. Inscripcion del Propietario y Medida de Filtro',
      s2: '2. Seleccionar Nivel de Membresia',
      s3: '3. Lista de 12 Puntos de Afinacion de Precision Florida Central',
      s4: '4. Programacion y Autorizacion del Miembro',
    },
    operatorPlaybook: {
      metaTitle: 'Guia de Lanzamiento y Configuracion de Operadores HVAC',
      metaSubject: 'Lista Completa de Despliegue, Boveda API, NFC y Google Play Store',
      p1Badge: 'GUIA OPERADOR',
      p1Title: 'Manual de Lanzamiento y Lista de Produccion del Operador',
      p1Subtitle: 'Pasos claros para poner en marcha tu sucursal HVAC en Florida Central.',
      s1: '1. Identidad de Sucursal y Verificacion de Entorno',
      s2: '2. Lista de Boveda de Conexiones y Claves (/admin)',
      s3: '3. Despliegue de Stickers NFC y Codigos QR Imprimibles',
      p2Badge: 'AGENTES Y PLAY STORE',
      p2Title: 'Agentes Autonomos, Redes/Correo y Lanzamiento Google Play',
      p2Subtitle: 'Verificacion de triaje IA 24/7, redes/correo automatizados y apps moviles.',
      s4: '4. Lista de Agentes Autonomos y Tienda Google Play',
    },
    aiDefaults: {
      homeownerName: 'Propietario Florida Central',
      propertyAddress: '9420 Narcoossee Rd, Lake Nona',
      phone: '(407) 555-0148',
      techName: 'Carlos Mendez (Tecnico Master)',
      epaCert: 'EPA-608-UNIV-84920',
      modelNumber: '25VNA848A003',
      serialNumber: '3824E19482',
      propScopeNotes:
        'Prellenado IA Completo: Presion estatica 0.48 IWC verificada, delta-T de 20.1F, base antihuracanes y supresor de picos.',
      diagFindings:
        'Prellenado IA Completo: Recalentamiento 11.8F y subenfriamiento 10.4F estables; drenaje PVC lavado y flotador SS2 probado.',
      diagRecommendations:
        'Activar Comfort Club semestral y cambiar filtro MERV-13 cada 90 dias antes del calor extremo de Orlando.',
      logWorkPerformed: [
        'Afinacion de Primavera + Lavado Drenaje + Prueba Capacitor OK',
        'Ajuste de Subenfriamiento Inverter y Cambio de Filtro',
        'Inspeccion Supresor de Tormentas y Lavado de Serpentin',
        'Calibracion Calefaccion Auxiliar de Otono',
        'Auditoria Anual de Sellado de Ductos y Flujo',
      ],
      preferredLangLabel: 'Spanish (Espanol)',
      signaturePlaceholder: 'Pre-Aprobacion Digital Verificada',
    },
  },
  pt: {
    docSuffix: '-PT',
    proposal: {
      metaTitle: 'Proposta Bom / Melhor / Ideal e Planilha de Descontos HVAC',
      metaSubject: 'Proposta de Reparo e Resumo de Credito Fiscal Federal 30%',
      p1Badge: 'PROPOSTA HVAC',
      p1Title: 'Opcoes Claras Bom / Melhor / Ideal e Resumo de Descontos',
      p1Subtitle:
        'Precos transparentes lado a lado projetados para o clima da Florida Central e incentivos.',
      s1: '1. Perfil do Cliente, Imovel e Sistema HVAC',
      s2: '2. Opcoes de Investimento Lado a Lado (Formulario Preenchivel)',
      optionTags: ['OPCAO A - BOM', 'OPCAO B - MELHOR', 'OPCAO C - IDEAL'],
      p2Badge: 'INCENTIVOS E ASSINATURA',
      p2Title: 'Detalhamento de Incentivos, Norma contra Furacoes e Autorizacao',
      p2Subtitle: 'Preencha ou ajuste opcionais, pagamento e assinatura abaixo.',
      s3: '3. Credito Fiscal 2026, Desconto da Concessionaria e Conformidade',
      s4: '4. Notas de Escopo e Selecao de Pagamento / Financiamento',
      s5: '5. Autorizacao do Cliente e Tecnico Master',
    },
    diagnostic: {
      metaTitle: 'Relatorio Tecnico de Campo e Conformidade EPA 2026',
      metaSubject: 'Telemetria HVAC, Fluxo de Ar, Seguranca e Registro EPA 608',
      p1Badge: 'DIAGNOSTICO CAMPO',
      p1Title: 'Relatorio Digital de Diagnostico HVAC e Fluxo de Ar',
      p1Subtitle:
        'Registro preciso de superaquecimento, subresfriamento, delta-T, estatica e seguranca.',
      s1: '1. Local de Atendimento, Equipamento e Credenciais do Tecnico',
      s2: '2. Leituras do Circuito Frigorigeno e Fluxo de Ar',
      s3: '3. Inspecao Mecanica, Dreno de Condensado e Surto Eletrico',
      p2Badge: 'LOG EPA / A2L',
      p2Title: 'Registro EPA Secao 608 e Seguranca A2L 2026',
      p2Subtitle:
        'Compativel com R-454B, R-32, R-410A e R-22 para recolhimento, carga e vazamentos.',
      s4: '4. Transicao HFC 2026 e Controle de Cilindro de Refrigerante',
      s5: '5. Constatacoes Tecnicas e Recomendacoes ao Cliente',
      s6: '6. Verificacao Final e Ciencia do Proprietario',
    },
    passport: {
      metaTitle: 'Passaporte de Saude do Equipamento e Garantia',
      metaSubject: 'Registro Permanente de Especificacoes da Unidade Interna e Externa',
      p1Badge: 'PASSAPORTE HVAC',
      p1Title: 'Passaporte de Saude do Equipamento e Certificado',
      p1Subtitle:
        'Fixar proximo a unidade interna para consulta rapida de garantia, filtro e NFC.',
      s1: '1. Especificacoes Registradas do Sistema HVAC',
      s2: '2. Historico Verificado de Revisoes Semestrais e Filtros',
    },
    comfortClub: {
      metaTitle: 'Contrato de Manutencao Preventiva Comfort Club',
      metaSubject: 'Plano Semestral de Revisao de Precisao e Filtros na Florida Central',
      p1Badge: 'COMFORT CLUB',
      p1Title: 'Contrato de Manutencao Preventiva Comfort Club',
      p1Subtitle:
        'Duas revisoes anuais, lembretes de troca de filtro e atendimento prioritario no verao.',
      s1: '1. Cadastro do Cliente e Especificacao do Filtro',
      s2: '2. Selecionar Plano de Assinatura',
      s3: '3. Checklist de 12 Pontos de Precisao Florida Central',
      s4: '4. Agendamento e Autorizacao do Assinante',
    },
    operatorPlaybook: {
      metaTitle: 'Playbook de Lancamento e Checklist do Operador HVAC',
      metaSubject: 'Checklist Completo de Implantacao, Cofre API, NFC e Google Play',
      p1Badge: 'PLAYBOOK OPERADOR',
      p1Title: 'Manual de Lancamento e Prontidao de Producao do Operador',
      p1Subtitle: 'Passo a passo para colocar sua operacao HVAC no ar na Florida Central.',
      s1: '1. Identidade da Filial e Verificacao do Ambiente',
      s2: '2. Checklist do Cofre de Conexoes e Chaves (/admin)',
      s3: '3. Implantacao de Adesivos NFC e Etiquetas QR',
      p2Badge: 'AGENTES E PLAY STORE',
      p2Title: 'Agentes Autonomos, Redes/E-mail e Publicacao Google Play',
      p2Subtitle: 'Verificacao de triagem IA 24/7, redes sociais, e-mails e apps moveis.',
      s4: '4. Checklist de Agentes Autonomos e Google Play Store',
    },
    aiDefaults: {
      homeownerName: 'Cliente Florida Central',
      propertyAddress: '9420 Narcoossee Rd, Lake Nona',
      phone: '(407) 555-0148',
      techName: 'Carlos Mendez (Tecnico Master)',
      epaCert: 'EPA-608-UNIV-84920',
      modelNumber: '25VNA848A003',
      serialNumber: '3824E19482',
      propScopeNotes:
        'Pre-Preenchimento IA Completo: Pressao estatica 0.48 IWC verificada, delta-T de 20.1F, base furacao e protetor de surto.',
      diagFindings:
        'Pre-Preenchimento IA Completo: Superaquecimento 11.8F e subresfriamento 10.4F estaveis; dreno PVC limpo e chave boia SS2 testada.',
      diagRecommendations:
        'Ativar Comfort Club semestral e substituir filtro MERV-13 a cada 90 dias antes do pico de calor de Orlando.',
      logWorkPerformed: [
        'Revisao de Primavera + Limpeza Dreno + Teste Capacitor OK',
        'Ajuste Fino Subresfriamento Inverter e Troca de Filtro',
        'Inspecao Protetor contra Raios e Lavagem de Serpentina',
        'Calibracao Aquecimento Auxiliar de Outono',
        'Auditoria Anual de Vedacao de Dutos e Vazao',
      ],
      preferredLangLabel: 'Portuguese (Portugues)',
      signaturePlaceholder: 'Pre-Aprovacao Digital Verificada',
    },
  },
};

export function getPdfStrings(lang?: UiLang): PdfLangCopy {
  return PDF_I18N[lang ?? 'en'] ?? PDF_I18N.en;
}
