export const profile = {
  name: 'Mohamed Afzan',
  brand: 'CYBER AFZAN',
  tagline: 'Web Application Penetration Tester | Computer Engineering Undergraduate',
  summary:
    'Web application penetration tester and security enthusiast focused on finding and explaining real-world vulnerabilities.',
  availability: 'Open to Cybersecurity Opportunities',
  location: 'Colombo, Sri Lanka',
  email: 'afzanofficial1@outlook.com',
  photo: '/Afzan-DP.jpeg',
  cv: '/Mohamed_Afzan_CV.pdf',
  links: {
    github: 'https://github.com/afzan32',
    linkedin: 'https://www.linkedin.com/in/afzanaslam',
    tryhackme: 'https://tryhackme.com/p/afzan32',
  },
  about: [
    'I am a Computer Engineering undergraduate at the University of Jaffna with practical experience in web application penetration testing, vulnerability assessment, Python-based security automation, and network security.',
    'I have participated in more than 30 local and international CTF competitions and enjoy solving practical cybersecurity challenges across offensive security, forensics, and defensive architecture.',
  ],
  interests: [
    'Web Application Pentesting',
    'Vulnerability Assessment',
    'Python Security Automation',
    'Network Security',
    'Offensive Security',
    'Digital Forensics',
    'Defensive Architecture',
  ],
} as const;

export const navItems = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#ctf', label: 'CTF' },
  { href: '#credentials', label: 'Credentials' },
  { href: '#contact', label: 'Contact' },
] as const;
