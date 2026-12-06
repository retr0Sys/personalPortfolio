import type { EduValue, Profession, TimelineEntry } from '../types/portfolio';

export const professions: Profession[] = [
  {
    id: 'educacion',
    title: { es: 'Profesor en Informática', en: 'CS Teacher (In Training)' },
    tagline: { es: 'Pedagogía y didáctica', en: 'Pedagogy & didactics' },
    description: {
      es: 'Futuro docente comprometido con mejorar la enseñanza de la tecnología, fomentando el pensamiento crítico y la creatividad en el aula.',
      en: 'Future teacher committed to improving how technology is taught, encouraging critical thinking and creativity in the classroom.',
    },
    skills: [
      { es: 'Pedagogía', en: 'Pedagogy' },
      { es: 'Didáctica', en: 'Didactics' },
      { es: 'Comunicación', en: 'Communication' },
      { es: 'Planificación', en: 'Lesson Planning' },
    ],
    accent: 'emerald',
  },
  {
    id: 'cybersec',
    title: { es: 'Ciberseguridad', en: 'Cybersecurity' },
    tagline: { es: 'Redes, SIEM y defensa', en: 'Networks, SIEM & defense' },
    description: {
      es: 'Autodidacta apasionado por la protección de sistemas y la seguridad de infraestructuras críticas, con enfoque ético y preventivo.',
      en: 'Self-taught practitioner focused on system protection, network defense, and critical infrastructure security with a preventive approach.',
    },
    skills: [
      { es: 'Análisis de riesgos', en: 'Risk Analysis' },
      { es: 'Redes & SIEM', en: 'Networks & SIEM' },
      { es: 'Firewall / IPS', en: 'Firewall / IPS' },
      { es: 'OSINT', en: 'OSINT' },
    ],
    accent: 'cyan',
  },
  {
    id: 'dev',
    title: { es: 'Desarrollador', en: 'Developer' },
    tagline: { es: 'Web, Java y Python', en: 'Web, Java & Python' },
    description: {
      es: 'Construyendo soluciones con código limpio y buenas prácticas, enfocado en desarrollo web y aplicaciones educativas.',
      en: 'Building solutions with clean code and sound practices, focused on web development and educational applications.',
    },
    skills: [
      { es: 'HTML / CSS / TS', en: 'HTML / CSS / TS' },
      { es: 'Java', en: 'Java' },
      { es: 'Python', en: 'Python' },
      { es: 'Git & SQL', en: 'Git & SQL' },
    ],
    accent: 'violet',
  },
  {
    id: 'tecnico',
    title: { es: 'Técnico IT & Contable', en: 'IT Tech & Accounting' },
    tagline: { es: 'Hardware, sistemas y contabilidad', en: 'Hardware, systems & accounting' },
    description: {
      es: 'Experiencia en diagnóstico, reparación y mantenimiento de equipos, junto con formación en gestión contable con Memory Conty.',
      en: 'Hands-on experience in PC diagnostics, repair, and maintenance, alongside computerized accounting training with Memory Conty.',
    },
    skills: [
      { es: 'Hardware', en: 'Hardware' },
      { es: 'Linux / Win Server', en: 'Linux / Win Server' },
      { es: 'Diagnóstico', en: 'Troubleshooting' },
      { es: 'Memory Conty', en: 'Memory Conty' },
    ],
    accent: 'amber',
  },
];

export const eduValues: EduValue[] = [
  {
    id: 'continuous-learning',
    title: { es: 'Aprendizaje continuo', en: 'Lifelong learning' },
    description: {
      es: 'Un profesor que nunca deja de aprender es un profesor que nunca deja de inspirar.',
      en: 'A teacher who never stops learning is a teacher who never stops inspiring.',
    },
    iconName: 'seedling',
  },
  {
    id: 'inclusion',
    title: { es: 'Inclusión', en: 'Inclusion' },
    description: {
      es: 'La tecnología es para todos. Cada estudiante merece acceso equitativo al conocimiento digital.',
      en: 'Technology is for everyone. Every student deserves fair access to digital knowledge.',
    },
    iconName: 'users',
  },
  {
    id: 'critical-thinking',
    title: { es: 'Pensamiento crítico', en: 'Critical thinking' },
    description: {
      es: 'No enseño a repetir, enseño a cuestionar. La verdadera educación forma mentes libres.',
      en: "I don't teach memorizing; I teach questioning. Real education forms independent minds.",
    },
    iconName: 'lightbulb',
  },
  {
    id: 'pedagogical-innovation',
    title: { es: 'Innovación pedagógica', en: 'Pedagogical innovation' },
    description: {
      es: 'Integrar la tecnología como medio, no como fin. Crear experiencias de aprendizaje significativas.',
      en: 'Using technology as a means rather than an end, creating meaningful learning experiences.',
    },
    iconName: 'flask',
  },
  {
    id: 'digital-ethics',
    title: { es: 'Ética digital', en: 'Digital ethics' },
    description: {
      es: 'Formar ciudadanos digitales responsables, conscientes de su huella en el mundo virtual.',
      en: 'Helping students become responsible digital citizens aware of their footprint online.',
    },
    iconName: 'globe',
  },
  {
    id: 'philosophy-tech',
    title: { es: 'Filosofía y tecnología', en: 'Philosophy & technology' },
    description: {
      es: 'Reflexionar sobre el impacto humano de cada herramienta que creamos y utilizamos.',
      en: 'Reflecting on the human impact of every tool we build and use.',
    },
    iconName: 'book',
  },
];

export const timelineEntries: TimelineEntry[] = [
  {
    id: 'cerp-profesorado',
    date: { es: '2024 — Actualidad', en: '2024 — Present' },
    title: { es: 'Estudiante de Profesorado en Informática', en: 'Computer Science Teaching Degree (In Progress)' },
    institution: 'CeRP Litoral Norte',
    description: {
      es: 'Carrera de grado orientada a la enseñanza de informática en educación media. Formación en pedagogía, didáctica y tecnología educativa.',
      en: 'Undergraduate teaching degree focused on secondary-level computer science education, covering pedagogy, didactics, and educational tech.',
    },
    type: 'formal',
    lens: ['all', 'educacion', 'dev'],
    highlight: true,
  },
  {
    id: 'memory-conty',
    date: { es: '2024', en: '2024' },
    title: { es: 'Auxiliar PC Contable Memory Conty', en: 'Accounting Software Assistant (Memory Conty)' },
    institution: 'Instituto PuntoCom',
    description: {
      es: 'Capacitación en gestión contable informatizada, uso de sistemas de registro, facturación y administración.',
      en: 'Training in computerized accounting, ledger recording, invoicing, and administration software.',
    },
    type: 'formal',
    lens: ['all', 'tecnico'],
  },
  {
    id: 'reparacion-pc',
    date: { es: '2023', en: '2023' },
    title: { es: 'Técnico en Reparación y Mantenimiento de PC', en: 'PC Repair & Maintenance Technician' },
    institution: 'Instituto PuntoCom',
    description: {
      es: 'Diagnóstico, reparación de hardware, mantenimiento preventivo y correctivo de equipos, ensamblaje y configuración.',
      en: 'Hardware diagnostics, preventive and corrective PC maintenance, assembly, and system setup.',
    },
    type: 'formal',
    lens: ['all', 'tecnico'],
  },
  {
    id: 'operador-pc',
    date: { es: '2019', en: '2019' },
    title: { es: 'Operador PC Profesional Avanzado', en: 'Advanced PC Operator' },
    institution: 'Instituto Técnico Uruguay',
    description: {
      es: 'Dominio de herramientas ofimáticas, sistemas operativos, navegación avanzada y productividad digital.',
      en: 'Proficiency in office tools, operating systems, and everyday digital productivity.',
    },
    type: 'formal',
    lens: ['all', 'tecnico', 'educacion'],
  },
  {
    id: 'autodidacta-cyber',
    date: { es: 'Autodidacta', en: 'Self-taught' },
    title: { es: 'Ciberseguridad', en: 'Cybersecurity' },
    institution: 'Google · Cisco · Fortinet · UTEC / AGESIC · OPSWAT',
    description: {
      es: 'Formación continua mediante certificaciones internacionales, laboratorios prácticos y estudio independiente en análisis de vulnerabilidades y defensa de infraestructuras.',
      en: 'Ongoing training through international certifications, labs, vulnerability analysis, and infrastructure defense.',
    },
    type: 'autodidacta',
    lens: ['all', 'cybersec'],
    highlight: true,
  },
  {
    id: 'autodidacta-dev',
    date: { es: 'Constante aprendizaje', en: 'Ongoing' },
    title: { es: 'Desarrollo web y Programación', en: 'Web Development & Programming' },
    institution: 'Proyectos propios',
    description: {
      es: 'Aprendizaje autodidacta de HTML, CSS, JavaScript, TypeScript, Java, Python y frameworks modernos aplicados a proyectos educativos y reales.',
      en: 'Self-taught study of HTML, CSS, JavaScript, TypeScript, Java, Python, and modern frameworks applied to educational and practical projects.',
    },
    type: 'autodidacta',
    lens: ['all', 'dev', 'educacion'],
    highlight: true,
  },
];
