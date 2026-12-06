import type { ProjectItem } from '../types/portfolio';

export const projects: ProjectItem[] = [
  {
    id: 'netaudit-pro',
    type: 'desarrollo',
    lens: ['all', 'cybersec', 'dev', 'tecnico'],
    title: { es: 'NetAudit Pro', en: 'NetAudit Pro' },
    description: {
      es: 'Software desarrollado para la auditoría de redes con el objetivo de facilitar el trabajo de los auditores (fines educativos).',
      en: 'Network auditing software built for educational purposes to simplify analysis and diagnostics.',
    },
    image: 'assets/netAudit.png',
    url: 'https://github.com/retr0Sys/NetAuditPro',
    linkType: 'github',
    stack: ['Python', 'Redes', 'Auditoría', 'Educación'],
    caseStudy: {
      context: {
        es: 'Quienes comienzan en auditoría de redes suelen lidiar con múltiples comandos sueltos para obtener un diagnóstico claro de hosts y puertos.',
        en: 'Beginners in network auditing often juggle separate CLI tools just to build a clear host and port overview.',
      },
      approach: {
        es: 'Se diseñó una herramienta centralizada con foco didáctico que estructura la recolección de datos de red y presenta resultados legibles.',
        en: 'Built a focused educational utility that structures network discovery data and outputs readable diagnostic summaries.',
      },
      takeaway: {
        es: 'Conecta programación práctica en Python con fundamentos TCP/IP y criterio ético en el diagnóstico de redes.',
        en: 'Connects practical Python development with TCP/IP fundamentals and responsible network diagnostics.',
      },
    },
  },
  {
    id: 'classia-sgr',
    type: 'desarrollo',
    lens: ['all', 'dev', 'educacion'],
    title: { es: 'Sistema de Gestión de Cursos | Classia', en: 'Course Management System | Classia' },
    description: {
      es: 'Proyecto educativo desarrollado como práctica de programación. Sistema de gestión de cursos con interfaz clara e intuitiva.',
      en: 'Educational programming project: a course management system with a straightforward interface.',
    },
    image: 'assets/1794402912515.jpg',
    url: 'https://github.com/retr0Sys/SGR-CSS-2025-Rework-T.R.S-M.E.C',
    linkType: 'github',
    stack: ['Java / Web', 'Gestión', 'UI'],
    caseStudy: {
      context: {
        es: 'Organizar cursos, inscripciones y seguimiento académico requiere flujos simples tanto para docentes como para estudiantes.',
        en: 'Managing courses, enrollments, and academic tracking calls for simple workflows for both teachers and students.',
      },
      approach: {
        es: 'Estructuración modular de vistas y lógica de administración priorizando claridad visual y validaciones consistentes.',
        en: 'Modular UI and management logic focused on visual clarity and consistent input validation.',
      },
      takeaway: {
        es: 'Consolidó buenas prácticas de diseño de interfaces y modelado de dominio aplicado al ámbito educativo.',
        en: 'Strengthened UI design practices and domain modeling tailored to educational workflows.',
      },
    },
  },
  {
    id: 'sgr-restaurante',
    type: 'desarrollo',
    lens: ['all', 'dev', 'tecnico'],
    title: { es: 'Sistema de Gestión de Restaurante', en: 'Restaurant Management System' },
    description: {
      es: 'Proyecto educativo desarrollado como práctica de programación. Sistema completo de gestión para restaurantes con interfaz intuitiva.',
      en: 'Educational programming project: a restaurant management system built around practical workflows.',
    },
    image: 'assets/proyecto1.png',
    url: 'https://github.com/retr0Sys/SGR-CSS-2025-Rework-T.R.S-M.E.C',
    linkType: 'github',
    stack: ['Java', 'Gestión', 'Práctica'],
    caseStudy: {
      context: {
        es: 'La operación diaria de un comercio exige coordinar mesas, pedidos y control administrativo sin fricción.',
        en: 'Daily restaurant operations require coordinating tables, orders, and administrative tracking smoothly.',
      },
      approach: {
        es: 'Implementación orientada a flujos reales de atención y registro administrativo con interfaz directa.',
        en: 'Implemented real-world service and administrative tracking flows behind a straightforward interface.',
      },
      takeaway: {
        es: 'Integró lógica de programación con nociones prácticas de administración y operación comercial.',
        en: 'Combined programming logic with practical business and administrative workflow design.',
      },
    },
  },
  {
    id: 'rea-ceibal',
    type: 'recurso',
    lens: ['all', 'educacion', 'tecnico'],
    title: { es: 'REA: Hardware & Software (Plan Ceibal)', en: 'OER: Hardware & Software (Plan Ceibal)' },
    description: {
      es: 'Proyecto educativo desarrollado para Plan Ceibal. Recurso interactivo abierto sobre hardware y software.',
      en: 'Educational resource created for Plan Ceibal: an interactive open learning module on hardware and software.',
    },
    image: 'assets/REACeibal.png',
    url: 'https://rea.ceibal.edu.uy/elp/el-cerebro-y-los-musculos-digitales/el_cuerpo_de_tu_dispositivo_el_hardware.html',
    linkType: 'external',
    stack: ['Plan Ceibal', 'Didáctica', 'Hardware & Software'],
    caseStudy: {
      context: {
        es: 'Explicar la diferencia entre hardware y software a estudiantes iniciales suele resultar abstracto si se enseña solo desde la teoría.',
        en: 'Explaining hardware vs. software to beginners often feels abstract when taught purely as theory.',
      },
      approach: {
        es: 'Diseño de un Recurso Educativo Abierto con metáforas accesibles ("cerebro y músculos digitales") y actividades interactivas.',
        en: 'Designed an Open Educational Resource using clear analogies and interactive checkpoints.',
      },
      takeaway: {
        es: 'Experiencia real en producción de material didáctico abierto para el ecosistema educativo uruguayo.',
        en: 'Hands-on experience authoring open didactic material for Uruguay’s public education ecosystem.',
      },
    },
  },
  {
    id: 'conexion-inversa',
    type: 'recurso',
    lens: ['all', 'cybersec', 'educacion'],
    title: { es: 'Conexión Inversa', en: 'Reverse Connection (Research)' },
    description: {
      es: 'Investigación personal de carácter educativo sobre el funcionamiento y los riesgos de una conexión inversa.',
      en: 'Personal educational research paper explaining how reverse connections work and their security implications.',
    },
    image: 'assets/ArticleConexInv.png',
    url: 'https://drive.google.com/file/d/1Mq7e8GRTKQksBOkS_bTxZDlW2aw8bYp_/view?usp=sharing',
    linkType: 'external',
    stack: ['Ciberseguridad', 'Redes', 'Artículo'],
    caseStudy: {
      context: {
        es: 'Comprender por qué el tráfico saliente representa un vector crítico suele quedar oculto detrás de jerga técnica.',
        en: 'Understanding why outbound traffic can become a critical security vector is often buried in dense jargon.',
      },
      approach: {
        es: 'Documento de investigación paso a paso explicando arquitectura cliente/servidor, diferencia con conexiones directas y medidas preventivas.',
        en: 'Step-by-step research document contrasting direct vs. reverse sessions alongside preventive controls.',
      },
      takeaway: {
        es: 'Une investigación en ciberseguridad con divulgación clara orientada al aprendizaje responsable.',
        en: 'Bridges cybersecurity research with clear, responsible technical writing.',
      },
    },
  },
];
