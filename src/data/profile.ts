// Edit this file to change what the site says.
const careerStart = new Date('2013-05-01');
// Recalculated on every build.
export const yearsExperience = Math.floor((Date.now() - careerStart.getTime()) / (365.25 * 24 * 60 * 60 * 1000));

export const profile = {
  name: 'Sibeesh Venu',
  role: 'Principal Software Engineer',
  company: 'Microsoft',
  location: 'Ireland',
  email: 'info@sibeeshpassion.com',
  blog: 'https://sibeeshpassion.com',
  image: '/img/profile.jpg?v=3',
  summary:
    'Principal Software Engineer at Microsoft specialising in security engineering, threat intelligence, cloud platforms, and large-scale distributed systems.',
  social: 'Principal Software Engineer at Microsoft | Security Engineering | Cloud Platforms',
};

export const stackOverflow = {
  url: 'https://stackoverflow.com/users/5550507/sibeesh-venu',
  reputation: '22,391',
  reputationShort: '22K+',
  reach: '9.5',
};

export const nav = [
  { label: 'About', id: 'about' },
  { label: 'Experience', id: 'experience' },
  { label: 'Writing', id: 'community' },
  { label: 'Skills', id: 'skills' },
  { label: 'Contact', id: 'contact' },
];

export const headline = 'I build secure, large‑scale systems that help security teams investigate threats faster.';

export const intro = [
  'I specialise in security engineering, threat intelligence, cloud platforms and large-scale distributed systems, leading work where engineering meets security, privacy and compliance.',
  'I enjoy ambiguous problems that need deep technical ownership, cross-team architecture and influence without authority, and growing the engineers around me.',
];

export const impact = [
  { metric: 'Days → ~1 hour', title: 'Security investigations', text: 'Led investigation platforms that turned multi-day, multi-team data retrieval into automated experiences.' },
  { metric: 'Shared → dedicated', title: 'Production identity', text: 'Replaced shared identities with dedicated service identities across numerous engineering teams, with security capabilities uninterrupted.' },
  { metric: 'Cloud migration', title: 'Platform modernisation', text: 'Independently led migrations of critical security services onto shared cloud platforms, strengthening compliance, scalability and disaster recovery.' },
  { metric: 'Across teams', title: 'Engineering standards', text: 'Established common development structures, planning practices and migration approaches across multiple teams.' },
  { metric: 'Mentoring', title: 'Growing engineers', text: 'Mentor engineers, take part in technical hiring, and introduced a mock interview programme for interns and engineers.' },
  { metric: 'Award-winning', title: 'Accessibility hackathon', text: 'Created and led an accessibility-focused hackathon initiative addressing real-world community challenges.' },
];

export const socialLinks = [
  { label: 'GitHub', icon: 'fa-github', url: 'https://github.com/SibeeshVenu' },
  { label: 'LinkedIn', icon: 'fa-linkedin', url: 'https://www.linkedin.com/in/SibeeshVenu' },
  { label: 'Twitter', icon: 'fa-twitter', url: 'https://twitter.com/SibeeshVenu' },
  { label: 'Stack Overflow', icon: 'fa-stack-overflow', url: stackOverflow.url },
  { label: 'Medium', icon: 'fa-medium', url: 'https://sibeeshvenu.medium.com' },
  { label: 'YouTube', icon: 'fa-youtube', url: 'https://www.youtube.com/@sibeeshvenu' },
];

export const stats = [
  { value: `${yearsExperience}+`, label: 'Years Experience' },
  { value: stackOverflow.reputationShort, label: 'Stack Overflow Rep' },
  { value: '500+', label: 'Articles' },
  { value: `${stackOverflow.reach}M+`, label: 'People Reached' },
  { value: '7', label: 'MVP Awards' },
  { value: '1', label: 'Book Published' },
];

export const experience: { date: string; title: string; company: string; summary?: string }[] = [
  { date: 'April 2022 - Present', title: 'Senior → Principal Software Engineer', company: 'Microsoft, Ireland', summary: 'Security investigation platforms, cloud migration and production identity.' },
  { date: 'March 2021 - February 2022', title: 'Product Director', company: 'LiveTiles, Ireland' },
  { date: 'October 2018 - March 2021', title: 'Full Stack Developer', company: 'MediaLesson GMBH, Germany' },
  { date: 'August 2016 - September 2018', title: 'Senior Software Engineer', company: 'Cognizant Technology Solutions, India' },
  { date: 'September 2014 - July 2016', title: 'Software Engineer', company: 'Customer Analytics India Pvt Ltd, India' },
  { date: 'May 2013 - September 2014', title: 'Software Engineer', company: 'iInterChange Systems Pvt Ltd, India' },
];

export const community = [
  {
    title: 'Stack Overflow', icon: 'fab fa-stack-overflow', featured: true,
    stat: `${stackOverflow.reputation} Reputation`,
    description: `Active contributor helping developers solve problems. Provided 250+ answers reaching ${stackOverflow.reach} million developers worldwide. Top contributor in ASP.NET Core, Azure, C#, and Angular topics.`,
    link: stackOverflow.url, linkText: 'View Profile',
  },
  {
    title: 'Medium', icon: 'fab fa-medium', stat: 'Technical Articles',
    description: 'Sharing insights on cloud architecture, .NET development, and software engineering best practices. Regular contributor to the developer community.',
    link: 'https://medium.com/@sibeeshvenu', linkText: 'Read Articles',
  },
  {
    title: 'Sibeesh Passion', icon: 'fas fa-blog', stat: '500+ Articles',
    description: 'Personal blog with comprehensive tutorials and guides on Azure, ASP.NET Core, Angular, and modern web development. Thousands of readers monthly.',
    link: profile.blog, linkText: 'Visit Blog',
  },
  {
    title: 'Published Author', icon: 'fas fa-book', stat: '1 Technical Book',
    description: '"ASP.NET Core and Azure with Raspberry Pi 4" - A comprehensive guide to building .NET Core applications on Raspbian OS with Azure integration.',
    link: 'https://www.amazon.in/Asp-Net-Core-Azure-Raspberry-Applications/dp/1484264428', linkText: 'View on Amazon',
  },
];

export const skills: Record<string, string[]> = {
  'Security Engineering': ['Threat Intelligence', 'Security Investigations', 'Identity & Access Security', 'Compliance', 'Privacy', 'BCDR'],
  'Cloud & Platform': ['Azure', 'AWS', 'Kubernetes', 'Docker', 'Cloud Migration', 'Platform Modernisation', 'Infrastructure as Code', 'ARM Templates', 'Serverless'],
  'Architecture & Distributed Systems': ['Distributed Systems', 'System Design', 'Event-Driven Architecture', 'Microservices', 'REST API', 'Performance Optimisation', 'AI/ML Integration'],
  'DevOps & Operational Excellence': ['Azure DevOps', 'CI/CD', 'Automation', 'Test Automation', 'Application Insights', 'Monitoring', 'Distributed Tracing'],
  'Languages & Frameworks': ['C#', '.NET', 'ASP.NET Core', 'Python', 'Node.js', 'TypeScript', 'JavaScript', 'Angular', 'React'],
  Data: ['SQL Server', 'Cosmos DB', 'MongoDB', 'Redis'],
  Leadership: ['Technical Leadership', 'Cross-team Architecture', 'Stakeholder Alignment', 'Engineering Standardisation', 'Mentoring', 'Technical Hiring'],
  'IoT & Edge': ['Azure IoT Hub', 'Raspberry Pi', 'Edge Devices'],
};

export const beyondCode = {
  text: 'Outside work I blog, make travel vlogs in Malayalam, contribute to Google Maps as a Level 9 Local Guide, enjoy night drives and stay active.',
  icons: ['fa-video', 'fa-plane', 'fa-map-location-dot', 'fa-car', 'fa-dumbbell'],
};
