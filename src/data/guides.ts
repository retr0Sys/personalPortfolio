import type { GuideItem } from '../types/portfolio';

export const guides: GuideItem[] = [
  {
    id: 'guide-reverse-conn',
    tag: { es: 'Ciberseguridad · Redes', en: 'Cybersecurity · Networks' },
    lens: ['all', 'cybersec', 'educacion'],
    readTime: { es: '4 min lectura', en: '4 min read' },
    title: {
      es: 'Conexión Inversa: cómo funciona y cómo detectarla',
      en: 'Reverse Connections: how they work and how to detect them',
    },
    summary: {
      es: 'Explicación didáctica sobre por qué las conexiones salientes evaden firewalls perimetrales y qué señales mirar en red y procesos.',
      en: 'A practical explanation of why outbound connections bypass perimeter firewalls and what network/process signals to watch.',
    },
    sections: [
      {
        heading: { es: 'La idea central', en: 'The core concept' },
        body: {
          es: 'En una conexión tradicional, el cliente inicia hacia el servidor. En una conexión inversa, el equipo comprometido inicia la sesión saliente hacia un puerto en escucha externo, aprovechando reglas de salida permisivas.',
          en: 'In a standard connection, the client reaches the server. In a reverse connection, the target machine initiates an outbound session to an external listener, leveraging permissive egress rules.',
        },
      },
      {
        heading: { es: 'Qué observar desde defensa', en: 'What to inspect defensively' },
        body: {
          es: 'Conviene auditar sockets activos con procesos padre inusuales (por ejemplo, shells lanzadas por servicios web) y restringir el tráfico saliente (egress filtering) solo a puertos y destinos necesarios.',
          en: 'Audit active sockets tied to unusual parent processes (such as shells spawned by web services) and apply egress filtering to allow only required outbound ports and destinations.',
        },
        code: 'ss -tunap | grep ESTAB\nps auxf | grep -E "bash|sh|nc|python"',
      },
    ],
    externalUrl: 'https://drive.google.com/file/d/1Mq7e8GRTKQksBOkS_bTxZDlW2aw8bYp_/view?usp=sharing',
    externalLabel: { es: 'Leer investigación completa', en: 'Read full research paper' },
  },
  {
    id: 'guide-hardware-classroom',
    tag: { es: 'Educación · Hardware', en: 'Education · Hardware' },
    lens: ['all', 'educacion', 'tecnico'],
    readTime: { es: '3 min lectura', en: '3 min read' },
    title: {
      es: 'Hardware y Software: analogía del cuerpo y el cerebro en el aula',
      en: 'Hardware & Software: teaching architecture through analogy',
    },
    summary: {
      es: 'Cómo abordar la relación entre CPU, memoria, periféricos y sistema operativo sin caer en definiciones memorísticas.',
      en: 'Approaching CPU, memory, peripherals, and operating systems in class without rote memorization.',
    },
    sections: [
      {
        heading: { es: 'Del objeto cotidiano al concepto', en: 'From everyday tools to concepts' },
        body: {
          es: 'Antes de definir registros o buses, funciona partir de tareas concretas del estudiante: qué pasa desde que toca una tecla hasta que aparece una letra en pantalla.',
          en: 'Before defining buses or registers, start from a concrete student action: tracing what happens from pressing a key to seeing a character appear.',
        },
      },
      {
        heading: { es: 'Enfoque práctico', en: 'Hands-on approach' },
        body: {
          es: 'El recurso publicado en Plan Ceibal combina diagramas interactivos y actividades breves para diferenciar componentes físicos, firmware y software de aplicación.',
          en: 'The Plan Ceibal OER pairs interactive diagrams with short activities to distinguish physical hardware, firmware, and application software.',
        },
      },
    ],
    externalUrl:
      'https://rea.ceibal.edu.uy/elp/el-cerebro-y-los-musculos-digitales/el_cuerpo_de_tu_dispositivo_el_hardware.html',
    externalLabel: { es: 'Abrir REA en Plan Ceibal', en: 'Open Plan Ceibal OER' },
  },
  {
    id: 'guide-linux-hardening',
    tag: { es: 'Sistemas · Linux', en: 'Systems · Linux' },
    lens: ['all', 'cybersec', 'tecnico', 'dev'],
    readTime: { es: '5 min lectura', en: '5 min read' },
    title: {
      es: 'Checklist base de hardening en un servidor Linux',
      en: 'Baseline Linux server hardening checklist',
    },
    summary: {
      es: 'Pasos concretos al levantar un servidor nuevo: SSH por llaves, firewall mínimo, actualizaciones y auditoría de servicios.',
      en: 'Practical steps when provisioning a server: key-based SSH, minimal firewall rules, updates, and service auditing.',
    },
    sections: [
      {
        heading: { es: '1. Reducir superficie expuesta', en: '1. Reduce exposed surface' },
        body: {
          es: 'Deshabilitar acceso root directo por SSH, exigir autenticación por llave pública y habilitar únicamente los puertos necesarios con UFW o nftables.',
          en: 'Disable direct root SSH login, enforce public-key authentication, and expose only required ports via UFW or nftables.',
        },
        code: 'sudo ufw default deny incoming\nsudo ufw allow OpenSSH\nsudo ufw enable',
      },
      {
        heading: { es: '2. Revisar qué escucha', en: '2. Check listening services' },
        body: {
          es: 'Cada servicio abierto es un punto de entrada potencial. Verificar puertos en escucha y mantener actualizados los paquetes críticos evita la mayoría de las exposiciones triviales.',
          en: 'Every listening socket is a potential entry point. Regularly inspecting open ports and patching core packages prevents most trivial exposures.',
        },
        code: 'ss -tulpn\nsudo apt update && sudo apt upgrade -y',
      },
    ],
  },
  {
    id: 'guide-siem-triage',
    tag: { es: 'SOC · SIEM', en: 'SOC · SIEM' },
    lens: ['all', 'cybersec'],
    readTime: { es: '4 min lectura', en: '4 min read' },
    title: {
      es: 'Cómo leer y priorizar una alerta en un SIEM',
      en: 'How to read and triage a SIEM alert',
    },
    summary: {
      es: 'Criterio práctico para separar ruido de incidentes reales mirando contexto, frecuencia y correlación entre fuentes.',
      en: 'Practical criteria to separate noise from real incidents using context, frequency, and multi-source correlation.',
    },
    sections: [
      {
        heading: { es: 'No mirar un log aislado', en: 'Never look at a single log in isolation' },
        body: {
          es: 'Un intento fallido de login no dice mucho por sí solo. Lo relevante aparece al correlacionar origen, horario, volumen y si luego existió un acceso exitoso desde la misma IP.',
          en: 'A single failed login tells very little. Meaningful signal comes from correlating source IP, timing, volume, and whether a successful login followed.',
        },
      },
      {
        heading: { es: 'Preguntas rápidas de triage', en: 'Quick triage questions' },
        body: {
          es: '¿El activo afectado es crítico? ¿Corresponde a un comportamiento esperado (ej. backup o escaneo interno)? ¿Qué ocurrió antes y después en el mismo host?',
          en: 'Is the asset critical? Does it match expected activity like backups or scheduled scans? What happened immediately before and after on that host?',
        },
      },
    ],
  },
];
