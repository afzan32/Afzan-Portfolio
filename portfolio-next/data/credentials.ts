export const certifications = [
  {
    name: 'ISC2 Certified in Cybersecurity (CC)',
    issuer: 'ISC2',
    note: 'Foundational certification covering core security principles, access controls, and network security.',
  },
  {
    name: 'PreSecurity',
    issuer: 'TryHackMe',
    note: 'Hands-on foundational security learning path.',
  },
  {
    name: 'Cybersecurity for Businesses',
    issuer: 'EC-Council',
    note: 'Security risk awareness and organizational defense fundamentals.',
  },
] as const;

export const education = {
  school: 'University of Jaffna',
  degree: 'BSc Eng. (Hons) in Computer Engineering',
  period: 'Apr 2022 – Present',
  coursework: [
    'Computer & Network Security',
    'Database Management Systems',
    'Software Construction',
  ],
} as const;

export const leadership = [
  'Student Ambassador, Legion Offensive Security (2025 – Present)',
  'President, Thoppur Undergraduate Science Association (2024 – 2025)',
] as const;

export const memberships = [
  'IEEE Student Member',
  'IESL Student Member',
  'CSSL',
] as const;

export const ctf = {
  headline: '30+',
  label: 'local and international CTF competitions',
  team: 'Team CyberRoot',
  since: 'Jun 2024',
  highlights: [
    'Top 10 placements in selected competitions',
    'Challenge categories: web, cryptography, forensics, reverse engineering, OSINT',
    'Practice on TryHackMe and Hack The Box',
  ],
} as const;
