export type SkillGroup = { title: string; icon: string; items: string[] };

export const skillGroups: SkillGroup[] = [
  { title: 'Languages', icon: 'code', items: ['Python', 'JavaScript', 'Java'] },
  {
    title: 'Security',
    icon: 'shield',
    items: [
      'Web App Pentesting',
      'Vulnerability Assessment',
      'OWASP Top 10',
      'Burp Suite',
      'Nmap',
    ],
  },
  {
    title: 'Networking',
    icon: 'network',
    items: ['TCP/IP', 'Network Security', 'Wireshark', 'Routing & Switching'],
  },
  { title: 'Operating Systems', icon: 'terminal', items: ['Linux', 'Windows'] },
  {
    title: 'Practice Platforms',
    icon: 'flag',
    items: ['TryHackMe', 'Hack The Box'],
  },
];
