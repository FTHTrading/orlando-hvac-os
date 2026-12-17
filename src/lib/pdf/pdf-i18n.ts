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
      metaTitle: 'Propuesta Bueno / Mejor / Óptimo y Hoja de Reembolsos HVAC',
      metaSubject: 'Propuesta de Reparación y Resumen de Crédito Fiscal Federal 30%',
      p1Badge: 'PROPUESTA HVAC',
      p1Title: 'Opciones Claras Bueno / Mejor / Óptimo y Resumen de Reembolsos',
      p1Subtitle:
        'Precios transparentes lado a lado diseñados para el clima de Florida Central e incentivos.',
      s1: '1. Perfil del Propietario, Propiedad y Equipo HVAC',
      s2: '2. Opciones de Inversión Lado a Lado (Formulario Rellenable)',
      optionTags: ['OPCIÓN A - BUENO', 'OPCIÓN B - MEJOR', 'OPCIÓN C - ÓPTIMO'],
      p2Badge: 'INCENTIVOS Y FIRMA',
      p2Title: 'Desglose de Incentivos, Norma Antihuracanes y Autorización',
      p2Subtitle: 'Complete o ajuste mejoras opcionales, forma de pago y firma abajo.',
      s3: '3. Crédito Fiscal 2026, Reembolso Eléctrico y Lista de Código',
      s4: '4. Notas del Alcance y Selección de Pago / Financiamiento',
      s5: '5. Autorización del Propietario y Técnico Máster',
    },
    diagnostic: {
      metaTitle: 'Reporte de Diagnóstico de Campo y Cumplimiento EPA 2026',
      metaSubject: 'Telemetría HVAC, Flujo de Aire, Seguridad y Registro EPA 608',
      p1Badge: 'DIAGNÓSTICO CAMPO',
      p1Title: 'Reporte Digital de Diagnóstico HVAC y Verificación de Flujo',
      p1Subtitle:
        'Registro exacto de recalentamiento, subenfriamiento, delta-T, presión estática y seguridad.',
      s1: '1. Sitio de Trabajo, Equipo y Credenciales del Técnico',
      s2: '2. Lecturas de Circuito de Refrigeración y Flujo de Aire',
      s3: '3. Inspección Mecánica, Drenaje de Condensado y Supresor',
      p2Badge: 'BITÁCORA EPA / A2L',
      p2Title: 'Registro EPA Sección 608 y Seguridad A2L 2026',
      p2Subtitle:
        'Soporta R-454B, R-32, R-410A y R-22 con trazabilidad de recuperación, carga y fugas.',
      s4: '4. Transición HFC 2026 y Control de Cilindro de Refrigerante',
      s5: '5. Hallazgos del Técnico y Recomendaciones para el Hogar',
      s6: '6. Verificación Final y Conformidad del Propietario',
    },
    passport: {
      metaTitle: 'Pasaporte de Salud del Equipo y Certificado de Garantía',
      metaSubject: 'Registro Permanente de Especificaciones de Manejadora y Condensador',
      p1Badge: 'PASAPORTE HVAC',
      p1Title: 'Pasaporte de Salud del Equipo y Certificado de Protección',
      p1Subtitle:
        'Colocar en el clóset de la manejadora para consulta instantánea de garantía y NFC.',
      s1: '1. Especificaciones Registradas del Sistema HVAC',
      s2: '2. Historial Verificado de Servicio Semestral y Filtros',
    },
    comfortClub: {
      metaTitle: 'Acuerdo de Mantenimiento Preventivo Comfort Club',
      metaSubject: 'Plan Semestral de Afinación de Precisión y Filtros en Florida Central',
      p1Badge: 'COMFORT CLUB',
      p1Title: 'Acuerdo de Mantenimiento Preventivo Comfort Club',
      p1Subtitle:
        'Dos afinaciones al año, recordatorios de filtros y despacho prioritario en olas de calor.',
      s1: '1. Inscripción del Propietario y Medida de Filtro',
      s2: '2. Seleccionar Nivel de Membresía',
      s3: '3. Lista de 12 Puntos de Afinación de Precisión Florida Central',
      s4: '4. Programación y Autorización del Miembro',
    },
    operatorPlaybook: {
      metaTitle: 'Guía de Lanzamiento y Configuración de Operadores HVAC',
      metaSubject: 'Lista Completa de Despliegue, Bóveda API, NFC y Google Play Store',
      p1Badge: 'GUÍA OPERADOR',
      p1Title: 'Manual de Lanzamiento y Lista de Producción del Operador',
      p1Subtitle: 'Pasos claros para poner en marcha tu sucursal HVAC en Florida Central.',
      s1: '1. Identidad de Sucursal y Verificación de Entorno',
      s2: '2. Lista de Bóveda de Conexiones y Claves (/admin)',
      s3: '3. Despliegue de Stickers NFC y Códigos QR Imprimibles',
      p2Badge: 'AGENTES Y PLAY STORE',
      p2Title: 'Agentes Autónomos, Redes/Correo y Lanzamiento Google Play',
      p2Subtitle: 'Verificación de triaje IA 24/7, redes/correo automatizados y apps móviles.',
      s4: '4. Lista de Agentes Autónomos y Tienda Google Play',
    },
    aiDefaults: {
      homeownerName: 'Propietario Florida Central',
      propertyAddress: '9420 Narcoossee Rd, Lake Nona',
      phone: '(407) 555-0148',
      techName: 'Carlos Méndez (Técnico Máster)',
      epaCert: 'EPA-608-UNIV-84920',
      modelNumber: '25VNA848A003',
      serialNumber: '3824E19482',
      propScopeNotes:
        'Prellenado IA Completo: Presión estática 0.48 IWC verificada, delta-T de 20.1F, base antihuracanes y supresor de picos.',
      diagFindings:
        'Prellenado IA Completo: Recalentamiento 11.8F y subenfriamiento 10.4F estables; drenaje PVC lavado y flotador SS2 probado.',
      diagRecommendations:
        'Activar Comfort Club semestral y cambiar filtro MERV-13 cada 90 días antes del calor extremo de Orlando.',
      logWorkPerformed: [
        'Afinación de Primavera + Lavado Drenaje + Prueba Capacitor OK',
        'Ajuste de Subenfriamiento Inverter y Cambio de Filtro',
        'Inspección Supresor de Tormentas y Lavado de Serpentín',
        'Calibración Calefacción Auxiliar de Otoño',
        'Auditoría Anual de Sellado de Ductos y Flujo',
      ],
      preferredLangLabel: 'Spanish (Español)',
      signaturePlaceholder: 'Pre-Aprobación Digital Verificada',
    },
  },
  pt: {
    docSuffix: '-PT',
    proposal: {
      metaTitle: 'Proposta Bom / Melhor / Ideal e Planilha de Descontos HVAC',
      metaSubject: 'Proposta de Reparo e Resumo de Crédito Fiscal Federal 30%',
      p1Badge: 'PROPOSTA HVAC',
      p1Title: 'Opções Claras Bom / Melhor / Ideal e Resumo de Descontos',
      p1Subtitle:
        'Preços transparentes lado a lado projetados para o clima da Flórida Central e incentivos.',
      s1: '1. Perfil do Cliente, Imóvel e Sistema HVAC',
      s2: '2. Opções de Investimento Lado a Lado (Formulário Preenchível)',
      optionTags: ['OPÇÃO A - BOM', 'OPÇÃO B - MELHOR', 'OPÇÃO C - IDEAL'],
      p2Badge: 'INCENTIVOS E ASSINATURA',
      p2Title: 'Detalhamento de Incentivos, Norma contra Furacões e Autorização',
      p2Subtitle: 'Preencha ou ajuste opcionais, pagamento e assinatura abaixo.',
      s3: '3. Crédito Fiscal 2026, Desconto da Concessionária e Conformidade',
      s4: '4. Notas de Escopo e Seleção de Pagamento / Financiamento',
      s5: '5. Autorização do Cliente e Técnico Máster',
    },
    diagnostic: {
      metaTitle: 'Relatório Técnico de Campo e Conformidade EPA 2026',
      metaSubject: 'Telemetria HVAC, Fluxo de Ar, Segurança e Registro EPA 608',
      p1Badge: 'DIAGNÓSTICO CAMPO',
      p1Title: 'Relatório Digital de Diagnóstico HVAC e Fluxo de Ar',
      p1Subtitle:
        'Registro preciso de superaquecimento, subresfriamento, delta-T, estática e segurança.',
      s1: '1. Local de Atendimento, Equipamento e Credenciais do Técnico',
      s2: '2. Leituras do Circuito Frigorígeno e Fluxo de Ar',
      s3: '3. Inspeção Mecânica, Dreno de Condensado e Surto Elétrico',
      p2Badge: 'LOG EPA / A2L',
      p2Title: 'Registro EPA Seção 608 e Segurança A2L 2026',
      p2Subtitle:
        'Compatível com R-454B, R-32, R-410A e R-22 para recolhimento, carga e vazamentos.',
      s4: '4. Transição HFC 2026 e Controle de Cilindro de Refrigerante',
      s5: '5. Constatações Técnicas e Recomendações ao Cliente',
      s6: '6. Verificação Final e Ciência do Proprietário',
    },
    passport: {
      metaTitle: 'Passaporte de Saúde do Equipamento e Garantia',
      metaSubject: 'Registro Permanente de Especificações da Unidade Interna e Externa',
      p1Badge: 'PASSAPORTE HVAC',
      p1Title: 'Passaporte de Saúde do Equipamento e Certificado',
      p1Subtitle:
        'Fixar próximo à unidade interna para consulta rápida de garantia, filtro e NFC.',
      s1: '1. Especificações Registradas do Sistema HVAC',
      s2: '2. Histórico Verificado de Revisões Semestrais e Filtros',
    },
    comfortClub: {
      metaTitle: 'Contrato de Manutenção Preventiva Comfort Club',
      metaSubject: 'Plano Semestral de Revisão de Precisão e Filtros na Flórida Central',
      p1Badge: 'COMFORT CLUB',
      p1Title: 'Contrato de Manutenção Preventiva Comfort Club',
      p1Subtitle:
        'Duas revisões anuais, lembretes de troca de filtro e atendimento prioritário no verão.',
      s1: '1. Cadastro do Cliente e Especificação do Filtro',
      s2: '2. Selecionar Plano de Assinatura',
      s3: '3. Checklist de 12 Pontos de Precisão Flórida Central',
      s4: '4. Agendamento e Autorização do Assinante',
    },
    operatorPlaybook: {
      metaTitle: 'Playbook de Lançamento e Checklist do Operador HVAC',
      metaSubject: 'Checklist Completo de Implantação, Cofre API, NFC e Google Play',
      p1Badge: 'PLAYBOOK OPERADOR',
      p1Title: 'Manual de Lançamento e Prontidão de Produção do Operador',
      p1Subtitle: 'Passo a passo para colocar sua operação HVAC no ar na Flórida Central.',
      s1: '1. Identidade da Filial e Verificação do Ambiente',
      s2: '2. Checklist do Cofre de Conexões e Chaves (/admin)',
      s3: '3. Implantação de Adesivos NFC e Etiquetas QR',
      p2Badge: 'AGENTES E PLAY STORE',
      p2Title: 'Agentes Autônomos, Redes/E-mail e Publicação Google Play',
      p2Subtitle: 'Verificação de triagem IA 24/7, redes sociais, e-mails e apps móveis.',
      s4: '4. Checklist de Agentes Autônomos e Google Play Store',
    },
    aiDefaults: {
      homeownerName: 'Cliente Flórida Central',
      propertyAddress: '9420 Narcoossee Rd, Lake Nona',
      phone: '(407) 555-0148',
      techName: 'Carlos Méndez (Técnico Máster)',
      epaCert: 'EPA-608-UNIV-84920',
      modelNumber: '25VNA848A003',
      serialNumber: '3824E19482',
      propScopeNotes:
        'Pré-Preenchimento IA Completo: Pressão estática 0.48 IWC verificada, delta-T de 20.1F, base furacão e protetor de surto.',
      diagFindings:
        'Pré-Preenchimento IA Completo: Superaquecimento 11.8F e subresfriamento 10.4F estáveis; dreno PVC limpo e chave boia SS2 testada.',
      diagRecommendations:
        'Ativar Comfort Club semestral e substituir filtro MERV-13 a cada 90 dias antes do pico de calor de Orlando.',
      logWorkPerformed: [
        'Revisão de Primavera + Limpeza Dreno + Teste Capacitor OK',
        'Ajuste Fino Subresfriamento Inverter e Troca de Filtro',
        'Inspeção Protetor contra Raios e Lavagem de Serpentina',
        'Calibração Aquecimento Auxiliar de Outono',
        'Auditoria Anual de Vedação de Dutos e Vazão',
      ],
      preferredLangLabel: 'Portuguese (Português)',
      signaturePlaceholder: 'Pré-Aprovação Digital Verificada',
    },
  },
};

export function getPdfStrings(lang?: UiLang): PdfLangCopy {
  return PDF_I18N[lang ?? 'en'] ?? PDF_I18N.en;
}
