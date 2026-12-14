export type Role = {
  title: string;
  org: string;
  period: string;
  bullets: string[];
};

export const experience: Role[] = [
  {
    title: 'Web Application Penetration Tester',
    org: 'CyberRoot (Pvt) Ltd',
    period: 'Apr 2026 – Oct 2026',
    bullets: [
      'Conducted web application security assessments to identify and evaluate security vulnerabilities.',
      'Performed vulnerability testing based on OWASP Top 10 and common web application security risks.',
      'Used Burp Suite, Nmap, and Kali Linux for reconnaissance and vulnerability analysis.',
    ],
  },
  {
    title: 'Project Manager – Smart Academic Calendar',
    org: 'University of Jaffna, Faculty of Engineering',
    period: 'Dec 2025 – Apr 2026',
    bullets: [
      'Managed agile project activities using Slack and Git, ensuring timely project delivery.',
      'Utilized ER diagrams, sequence diagrams, and user stories for system planning and development.',
      'Presented the developed system and technical documentation to academic panels.',
    ],
  },
  {
    title: 'CTF Participant',
    org: 'Team CyberRoot',
    period: 'Jun 2024 – Present',
    bullets: [
      'Participated in local and international CTF competitions, solving complex cybersecurity challenges.',
      'Collaborated with team members to develop and implement effective strategies for vulnerability exploitation and defense.',
    ],
  },
];
