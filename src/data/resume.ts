export const profile = {
  name: 'Rama Krishna Popuri',
  shortName: 'RAMA.POPURI',
  title: 'Full Stack Developer',
  version: 'V5.26.JAVA',
  status: 'OPEN TO WORK',
  tagline: 'Translating Complex Enterprise Systems Into',
  taglineHighlight: 'Scalable, Production-Ready Solutions.',
  summary:
    'Full Stack Developer with 5+ years building enterprise web applications across HR/payroll, banking, and healthcare. Specialized in Java, Spring Boot, Microservices, React, TypeScript, AWS, Azure, and GenAI — delivering stable systems from UI to database.',
  phone: '(567) 331-2232',
  email: 'ramakrishnapopuri1998@gmail.com',
  linkedin: 'https://www.linkedin.com/in/rama-krishna-popuri',
  location: 'Dallas, Texas',
  yearsOfExperience: '5+',
  uuid: 'RAMA_POPURI_MS_CIS',
  graduationPhoto: '/images/graduation.jpg',
};

export const navLinks = [
  { id: 'hero', label: 'HOME' },
  { id: 'skills', label: 'TECH_STACK' },
  { id: 'experience', label: 'TIMELINE' },
  { id: 'education', label: 'CREDENTIALS' },
  { id: 'contact', label: 'CONNECT' },
];

export const skillMatrix = [
  {
    id: '01',
    track: 'BACKEND & JAVA ENGINE',
    icon: 'database',
    description: 'Enterprise backend services, REST APIs, and microservices architecture.',
    skills: [
      'Java',
      'Spring Boot',
      'Spring MVC',
      'Microservices',
      'REST APIs',
      'SOAP',
      'JPA',
      'JDBC',
      'Node.js',
    ],
  },
  {
    id: '02',
    track: 'FRONTEND & UI LAYER',
    icon: 'layout',
    description: 'Responsive, reusable UI components and modern single-page applications.',
    skills: [
      'React.js',
      'TypeScript',
      'Angular',
      'JavaScript',
      'HTML5',
      'CSS3',
      'Bootstrap',
      'JSON',
      'XML',
    ],
  },
  {
    id: '03',
    track: 'CLOUD & DEVOPS PIPELINE',
    icon: 'cloud',
    description: 'Cloud-native deployment, CI/CD automation, and production monitoring.',
    skills: [
      'AWS',
      'Azure',
      'Docker',
      'Kubernetes',
      'Jenkins',
      'Terraform',
      'CI/CD',
      'Kafka',
      'CloudWatch',
    ],
  },
  {
    id: '04',
    track: 'AI / GENAI & DATA',
    icon: 'brain',
    description: 'LLM integration, RAG pipelines, and intelligent automation workflows.',
    skills: [
      'GenAI',
      'LLMs',
      'RAG',
      'LangChain',
      'Vector DBs',
      'Prompt Engineering',
      'Python',
      'SQL',
      'MongoDB',
    ],
  },
];

export const experiences = [
  {
    track: 'CURRENT PIPELINE',
    trackColor: 'teal',
    company: 'Paycom',
    role: 'Full-Stack Developer',
    location: 'Dallas, Texas',
    period: 'Aug 2025 – Feb 2026',
    highlights: [
      'Built internal automation platform with Java, Spring Boot, React, TypeScript, and MySQL for 200+ users.',
      'Developed REST APIs and Kafka-driven event processing — reduced manual effort by 30%.',
      'Added auth, health checks, and logging — cut production support issues by 20%.',
      'Deployed via Docker, Kubernetes, and CI/CD pipelines.',
    ],
    tech: ['Java', 'Spring Boot', 'React', 'TypeScript', 'MySQL', 'Kafka', 'Docker'],
  },
  {
    track: 'BANKING TRACK',
    trackColor: 'orange',
    company: 'Bank of America',
    role: 'Full-Stack Developer',
    location: 'Dallas, Texas',
    period: 'Jan 2024 – Jul 2025',
    highlights: [
      'Maintained internal banking platform with Java, Spring Boot, React, TypeScript, and AWS.',
      'Built reusable UI components and microservices — lowered support dependency by 20%.',
      'Optimized SQL/NoSQL queries — improved response time by 35%.',
      'Used EC2, S3, IAM, RDS, VPC, and CloudWatch for cloud operations.',
    ],
    tech: ['Java', 'Spring Boot', 'React', 'AWS', 'SQL', 'NoSQL', 'Kubernetes'],
  },
  {
    track: 'HEALTHCARE TRACK',
    trackColor: 'teal',
    company: 'Sigma Tech Solution',
    role: 'Software Developer',
    location: 'Hyderabad, India',
    period: 'Jan 2020 – Jul 2022',
    highlights: [
      'Developed Healthcare Patient Service Portal with Java/J2EE, Spring MVC, Angular.js, and Azure.',
      'Built RESTful and SOAP APIs — improved page load time by 40%.',
      'Optimized Oracle SQL and stored procedures — reduced query time by 50%.',
      'Automated JUnit testing in Jenkins CI/CD — improved bug detection by 45%.',
    ],
    tech: ['Java', 'Spring MVC', 'Angular.js', 'Azure', 'Oracle SQL', 'JUnit'],
  },
];

export const education = {
  school: 'Southern Arkansas University',
  location: 'Magnolia, Arkansas',
  degree: "Master's, Computer Information Science",
  year: 'May 2024',
  badge: 'GRADUATE',
};

export const certifications = [
  {
    id: 'aws-saa',
    name: 'AWS Certified Solutions Architect',
    level: 'Associate',
    year: '2024',
    issuer: 'Amazon Web Services',
    image: '/certificates/aws-solutions-architect.jpg',
    pdf: '/certificates/aws-solutions-architect.pdf',
    badge: 'AWS CERTIFIED',
  },
];

export const terminalCode = `// RamaPortfolioPipeline.java
@SpringBootApplication
public class FullStackDeveloper {

    private final String experience = "5+ years";
    private final List<String> domains =
        List.of("HR/Payroll", "Banking", "Healthcare");
    private final String status = "OPEN_TO_WORK";

    public String deploy() {
        return "✓ Production-ready solutions delivered";
    }

    public static void main(String[] args) {
        FullStackDeveloper dev = new FullStackDeveloper();
        System.out.println(dev.deploy());
    }
}`;

export const connectLinks = [
  {
    id: 'email',
    label: 'EMAIL_LINK',
    value: 'ramakrishnapopuri1998@gmail.com',
    href: 'mailto:ramakrishnapopuri1998@gmail.com',
    icon: 'mail',
  },
  {
    id: 'linkedin',
    label: 'LINKEDIN_CONNECT',
    value: 'linkedin.com/in/rama-krishna-popuri',
    href: 'https://www.linkedin.com/in/rama-krishna-popuri',
    icon: 'linkedin',
  },
  {
    id: 'phone',
    label: 'DIRECT_LINE',
    value: '(567) 331-2232',
    href: 'tel:+15673312232',
    icon: 'phone',
  },
];
