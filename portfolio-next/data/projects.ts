export type ProjectCategory = 'security' | 'networking' | 'development';

export type Project = {
  slug: string;
  title: string;
  categories: ProjectCategory[];
  description: string;
  bullets?: string[];
  tags: string[];
};

export const projectFilters: { id: 'all' | ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'security', label: 'Security' },
  { id: 'networking', label: 'Networking' },
  { id: 'development', label: 'Development' },
];

export const projects: Project[] = [
  {
    slug: 'osint-recon-tool',
    title: 'Automated OSINT Reconnaissance Tool',
    categories: ['security'],
    description:
      'Engineered a Python OSINT reconnaissance pipeline automating Google and DuckDuckGo search dorking, which reduced manual domain triage times by 58% while maintaining alert accuracy.',
    tags: ['Python', 'OSINT', 'Automation'],
  },
  {
    slug: 'enterprise-network-design',
    title: 'Enterprise Network Design for Multinational Corporation',
    categories: ['networking'],
    description:
      'Designed an enterprise network infrastructure supporting five departments and 20+ VLANs using Cisco Packet Tracer.',
    tags: ['Network Design', 'Security', 'Cisco Packet Tracer'],
  },
  {
    slug: 'webrtc-video-conferencing',
    title: 'Real-Time Video Conferencing Application Using WebRTC',
    categories: ['development'],
    description:
      'Built a full-stack real-time peer-to-peer video conferencing application powered by WebRTC, Socket.io, Node.js, and React, featuring low-latency live audio and video streaming, instant text chat, screen sharing, and dynamic room management for seamless multi-user collaboration.',
    tags: ['WebRTC', 'Socket.io', 'Node.js', 'React'],
  },
  {
    slug: 'distributed-search-engine',
    title: 'Distributed Search Engine',
    categories: ['development', 'networking'],
    description:
      'Designed an intent-aware search architecture that routes queries to specialized Text, Metadata, and Tag nodes instead of broadcasting to all shards.',
    bullets: [
      'Fixed a MapReduce prototype that failed at 100K documents, scaling the new design across Wikipedia, arXiv, and Open Food Facts data.',
      'Benchmarked against Elasticsearch, OpenSearch, and Solr: 1.26-1.90 ms median latency at 10K-100K documents.',
    ],
    tags: ['Distributed Systems', 'Docker', 'Node.js'],
  },
];
