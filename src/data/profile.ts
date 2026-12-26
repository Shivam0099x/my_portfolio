export const profile = {
  name: 'Shivam Patel',
  role: 'Full Stack Developer',
  focus: 'DevOps & Generative AI Enthusiast',
  github: 'https://github.com/Shivam0099x',
  linkedin: 'https://www.linkedin.com/in/shivam-patel-a3531a300/',
  resume: 'https://drive.google.com/file/d/1S_c-EL-R3D-iQNrf_sip-mpIqhE4cyPx/view',
  email: 'shivamm4862@gmail.com',
  whatsapp: 'https://wa.me/918103658140',
  intro: "I'm a full-stack developer who likes building applications and learning how the systems behind them work. I have hands-on experience across the React and Node ecosystem, with project work in APIs, authentication, databases, and AI-assisted tools. Lately I’ve been digging further into cloud infrastructure, distributed systems, and generative AI.",
}

export const projects = [
  {
    no: '01', name: 'Tech Blog', kind: 'FULL STACK · PUBLISHING', mark: 'T/B', tone: 'violet',
    description: 'A full-stack publishing platform with public articles and authenticated, user-specific content management.',
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'BetterAuth'],
    url: 'https://tech-blog-website-omega.vercel.app/',
  },
  {
    no: '02', name: 'RoastMyCode', kind: 'GENERATIVE AI · DEVELOPER TOOL', mark: 'R!', tone: 'ember',
    description: 'An AI code review experience mixing playful roasts with constructive suggestions developers can act on.',
    stack: ['LLM integration', 'Prompt engineering', 'Code analysis'],
    url: 'https://roast-my-code-jet.vercel.app/',
  },
  {
    no: '03', name: 'ScamLens', kind: 'AI · DIGITAL SAFETY', mark: 'S/L', tone: 'ice',
    description: 'An application focused on helping people examine suspicious messages and improve their awareness of online scams.',
    stack: ['AI', 'Message analysis', 'Cybersecurity awareness'],
    url: 'https://scamlens-fe.vercel.app/',
  },
  {
    no: '04', name: 'QueueCare', kind: 'HEALTHCARE · QUEUE EXPERIENCE', mark: 'Q.', tone: 'moss',
    description: 'A clinic appointments and live queue experience designed to make the visit flow easier to follow.',
    stack: ['Appointments', 'Live queue'],
    url: 'https://queue-care-steel.vercel.app/login',
  },
]

export const skillGroups = [
  {
    label: 'Full stack', kicker: 'FROM THE RESUME',
    skills: ['JavaScript', 'TypeScript', 'Java', 'React.js', 'Next.js', 'HTML5', 'CSS3', 'Tailwind CSS', 'Framer Motion', 'Redux Toolkit', 'Zustand', 'Node.js', 'Express.js', 'REST APIs', 'JWT', 'BetterAuth', 'Clerk', 'PostgreSQL', 'MongoDB', 'Redis', 'Prisma ORM', 'Mongoose', 'Git', 'GitHub', 'Postman'],
  },
  {
    label: 'Systems', kicker: 'CORE FOUNDATIONS',
    skills: ['Data Structures & Algorithms', 'OOP', 'DBMS', 'Computer Networks', 'Operating Systems', 'System Design', 'Microservices', 'Linux'],
  },
  {
    label: 'DevOps + AI', kicker: 'BUILDING KNOWLEDGE',
    skills: ['Shell scripting', 'Docker', 'AWS', 'CI/CD', 'Kubernetes', 'Terraform', 'LangChain', 'LangGraph', 'RAG', 'Agentic AI', 'Vector databases', 'Graph databases'],
  },
]

export const explorations = [
  { index: '01', name: 'Distributed systems', note: 'Reliability, coordination, and tradeoffs at scale.' },
  { index: '02', name: 'Cloud infrastructure', note: 'Networking, containers, automation, and operations.' },
  { index: '03', name: 'Generative AI', note: 'Useful applications, agent workflows, and retrieval.' },
]
