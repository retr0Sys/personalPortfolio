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
        es: 'Al empezar en auditoría de redes suele costar armar una vista clara de hosts y puertos usando varios comandos por separado.',
        en: 'Starting out in network auditing often means running several separate CLI tools just to see hosts and open ports clearly.',
      },
      approach: {
        es: 'Reuní las consultas básicas en una sola herramienta en Python con salida ordenada y pensada para aprender.',
        en: 'Grouped core discovery checks into a single Python tool with clean, learner-friendly output.',
      },
      takeaway: {
        es: 'Me permitió unir programación en Python con conceptos de redes TCP/IP y uso responsable.',
        en: 'Brought together Python scripting, TCP/IP fundamentals, and responsible diagnostics.',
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
        es: 'Llevar registro de cursos, inscripciones y entregas pide pantallas simples tanto para docentes como para alumnos.',
        en: 'Tracking courses, enrollments, and progress works best when screens stay simple for both teachers and students.',
      },
      approach: {
        es: 'Armé vistas separadas por rol y formularios validados para que gestionar el curso no sea engorroso.',
        en: 'Structured role-based views and validated forms to keep daily course administration straightforward.',
      },
      takeaway: {
        es: 'Práctica directa de diseño de interfaz y modelado de datos aplicado a un caso educativo real.',
        en: 'Practical UI design and data modeling applied to an educational scenario.',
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
        es: 'En un restaurante hace falta coordinar mesas, pedidos y caja sin demoras ni pantallas confusas.',
        en: 'Running a restaurant requires keeping tables, orders, and billing aligned without slow or confusing screens.',
      },
      approach: {
        es: 'Implementé el flujo completo de atención y control administrativo buscando que cualquier usuario lo entienda rápido.',
        en: 'Built the service and administrative workflow so any staff member can pick it up quickly.',
      },
      takeaway: {
        es: 'Unió lógica de programación con nociones reales de administración comercial.',
        en: 'Combined programming logic with real-world business administration workflows.',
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
        es: 'Explicar la diferencia entre hardware y software a estudiantes que recién empiezan suele quedar abstracto si es solo teoría.',
        en: 'Explaining hardware vs. software to beginners easily feels abstract when taught only from theory.',
      },
      approach: {
        es: 'Armé un recurso interactivo usando metáforas cercanas ("cerebro y músculos digitales") y actividades cortas.',
        en: 'Created an interactive module using everyday analogies ("digital brain and muscles") and short activities.',
      },
      takeaway: {
        es: 'Experiencia concreta publicando material didáctico abierto para Plan Ceibal.',
        en: 'Real experience authoring open learning material for Plan Ceibal in Uruguay.',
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
        es: 'Entender por qué una conexión saliente puede convertirse en un riesgo suele quedar escondido detrás de mucha jerga técnica.',
        en: 'Understanding why outbound traffic can become a security risk is often hidden behind heavy jargon.',
      },
      approach: {
        es: 'Escribí una guía paso a paso comparando conexiones directas e inversas junto con formas concretas de prevenirlas.',
        en: 'Wrote a step-by-step guide comparing direct vs. reverse connections alongside practical defenses.',
      },
      takeaway: {
        es: 'Combina estudio de ciberseguridad con explicación clara para quien está aprendiendo.',
        en: 'Combines cybersecurity study with clear explanations for learners.',
      },
    },
  },
];
