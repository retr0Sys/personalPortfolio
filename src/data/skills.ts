import type { TechItem } from '../types/portfolio';

export const techItems: TechItem[] = [
  // Lenguajes
  { id: 'html', name: 'HTML5', category: 'lenguajes', level: 5, lens: ['all', 'dev', 'educacion'], badge: 'WEB' },
  { id: 'css', name: 'CSS3 / Tailwind', category: 'lenguajes', level: 4, lens: ['all', 'dev'], badge: 'UI' },
  { id: 'js', name: 'JavaScript / TS', category: 'lenguajes', level: 4, lens: ['all', 'dev', 'educacion'], badge: 'TS' },
  { id: 'java', name: 'Java', category: 'lenguajes', level: 5, lens: ['all', 'dev', 'educacion'], badge: 'OOP' },
  { id: 'python', name: 'Python', category: 'lenguajes', level: 4, lens: ['all', 'dev', 'cybersec', 'educacion'], badge: 'AUTO' },
  { id: 'php', name: 'PHP', category: 'lenguajes', level: 3, lens: ['all', 'dev'], badge: 'BACK' },
  { id: 'sql', name: 'SQL (MySQL / MSSQL)', category: 'lenguajes', level: 4, lens: ['all', 'dev', 'cybersec'], badge: 'DB' },
  { id: 'bash', name: 'Bash', category: 'lenguajes', level: 3, lens: ['all', 'cybersec', 'tecnico'], badge: 'CLI' },

  // Ciberseguridad
  { id: 'siem', name: 'SIEM', category: 'ciberseguridad', level: 3, lens: ['all', 'cybersec'], badge: 'SOC' },
  { id: 'wireshark', name: 'Wireshark', category: 'ciberseguridad', level: 4, lens: ['all', 'cybersec', 'tecnico'], badge: 'PCAP' },
  { id: 'nmap', name: 'Nmap', category: 'ciberseguridad', level: 4, lens: ['all', 'cybersec'], badge: 'SCAN' },
  { id: 'firewall', name: 'Firewall', category: 'ciberseguridad', level: 4, lens: ['all', 'cybersec', 'tecnico'], badge: 'NET' },
  { id: 'ids-ips', name: 'IDS / IPS', category: 'ciberseguridad', level: 3, lens: ['all', 'cybersec'], badge: 'DEF' },
  { id: 'iam', name: 'IAM', category: 'ciberseguridad', level: 4, lens: ['all', 'cybersec'], badge: 'AUTH' },
  { id: 'edr', name: 'EDR', category: 'ciberseguridad', level: 3, lens: ['all', 'cybersec'], badge: 'ENDP' },
  { id: 'soar', name: 'SOAR', category: 'ciberseguridad', level: 3, lens: ['all', 'cybersec'], badge: 'OPS' },
  { id: 'endpoint-mgr', name: 'EndPoint Manager', category: 'ciberseguridad', level: 4, lens: ['all', 'cybersec', 'tecnico'], badge: 'MDM' },
  { id: 'kali', name: 'Kali Linux', category: 'ciberseguridad', level: 3, lens: ['all', 'cybersec'], badge: 'LAB' },

  // Sistemas, Redes & Cloud
  { id: 'linux', name: 'Linux', category: 'cloud', level: 5, lens: ['all', 'cybersec', 'dev', 'tecnico'], badge: 'OS' },
  { id: 'arch', name: 'Arch Linux', category: 'cloud', level: 3, lens: ['all', 'tecnico', 'cybersec'], badge: 'OS' },
  { id: 'win-server', name: 'Windows Server', category: 'cloud', level: 4, lens: ['all', 'cybersec', 'tecnico'], badge: 'SRV' },
  { id: 'redes', name: 'Redes TCP/IP', category: 'cloud', level: 4, lens: ['all', 'cybersec', 'tecnico', 'educacion'], badge: 'NET' },
  { id: 'gcp', name: 'Google Cloud', category: 'cloud', level: 4, lens: ['all', 'cybersec', 'dev'], badge: 'GCP' },
  { id: 'packet-tracer', name: 'CISCO Packet Tracer', category: 'cloud', level: 3, lens: ['all', 'educacion', 'tecnico'], badge: 'SIM' },
  { id: 'proxmox', name: 'Proxmox', category: 'cloud', level: 3, lens: ['all', 'tecnico', 'cybersec'], badge: 'HYP' },

  // Herramientas & Didáctica
  { id: 'vscode', name: 'VS Code', category: 'herramientas', level: 5, lens: ['all', 'dev'], badge: 'IDE' },
  { id: 'intellij', name: 'IntelliJ IDEA', category: 'herramientas', level: 5, lens: ['all', 'dev'], badge: 'IDE' },
  { id: 'git', name: 'Git & GitHub', category: 'herramientas', level: 5, lens: ['all', 'dev', 'educacion'], badge: 'VCS' },
  { id: 'docker', name: 'Docker', category: 'herramientas', level: 4, lens: ['all', 'dev', 'cybersec'], badge: 'CONT' },
  { id: 'virtualbox', name: 'VirtualBox', category: 'herramientas', level: 4, lens: ['all', 'tecnico', 'cybersec', 'educacion'], badge: 'VM' },
  { id: 'scratch', name: 'Scratch', category: 'herramientas', level: 5, lens: ['all', 'educacion'], badge: 'EDU' },
  { id: 'microbit', name: 'Micro:Bit', category: 'herramientas', level: 5, lens: ['all', 'educacion'], badge: 'EDU' },
  { id: 'ai-ml', name: 'AI / ML', category: 'herramientas', level: 4, lens: ['all', 'dev', 'educacion'], badge: 'AI' },
  { id: 'memory-conty', name: 'Memory Conty', category: 'herramientas', level: 4, lens: ['all', 'tecnico'], badge: 'CONT' },
];
