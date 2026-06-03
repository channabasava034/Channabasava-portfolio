export interface Skill {
  name: string;
  level: number; // 0 to 100 for percentage
}

export interface SkillCategory {
  title: string;
  icon: string; // Lucide icon name representation
  skills: Skill[];
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  techStack: string[];
  githubUrl: string;
  demoUrl?: string;
  category: 'Full Stack' | 'Android' | 'Machine Learning';
  imageUrl: string; // Beautiful canvas gradient descriptor or illustration reference
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  location: string;
  responsibilities: string[];
  skillsLearned: string[];
}

export interface Education {
  degree: string;
  college: string;
  university: string;
  period: string;
  gpa?: string;
  details: string[];
}

export interface Certification {
  title: string;
  issuer: string;
  date: string;
  credentialId?: string;
  link?: string;
}

export interface Achievement {
  id: string;
  count: number;
  suffix: string;
  title: string;
  description: string;
}

export const PERSONAL_INFO = {
  name: "Channabasava",
  title: "Full Stack Developer",
  subTitles: [
    "Full Stack Developer",
    "Android App Developer",
    "Cloud enthusiast & Engineer"
  ],
  tagline: "Building scalable, high-performance web backends, visual client-side user interfaces, and feature-rich Android experiences.",
  aboutText: "I am a passionate Computer Science Engineering student and an aspiring Full Stack Developer, Android Developer, and Cloud Engineer. With hands-on foundation in modern framework stacks and practical internship experience at LTIMindtree, I focus on engineering clean, modular, and optimized system designs. I enjoy solving complex algorithm problems, architecting robust API backends in Spring Boot, designing sleek reactive user experiences in React, and publishing responsive mobile applications.",
  email: "bchannabasava034@gmail.com",
  phone: "+91 9353144701", // Professional placeholder phone number can be refined
  location: "Bengaluru, Karnataka",
  github: "https://github.com/dashboard",
  linkedin: "https://www.linkedin.com/in/channabasavab060504?utm_source=share_via&utm_content=profile&utm_medium=member_android",
  resumeUrl: "/Channabasava_Resume.pdf"
};

  export const SKILLS_DATA: SkillCategory[] = [
    {
      title: "Programming Languages",
  icon: "Code2",
  skills: [
    { name: "Java", level: 90 },
    { name: "Python", level: 60 },
    { name: "Kotlin", level: 80 },
    { name: "SQL", level: 85 },
    { name: "JavaScript", level: 75 }
  ]
    },
    {
      title: "Frontend Development",
      icon: "Layout",
      skills: [
        { name: "React.js", level: 88 },
        { name: "HTML5 & CSS3", level: 96 },
        { name: "Material UI", level: 78 },
        { name: "Jetpack Compose(Android Development)", level: 90 }
      ]
    },
  {
    title: "Backend Development",
icon: "Server",
skills: [
  { name: "Java", level: 88 },
  { name: "Spring Framework Dependencies", level: 95 },
  { name: "Hibernate", level: 78 },
  { name: "JDBC", level: 82 },
  { name: "REST APIs", level: 80 },
  { name: "Firebase Authentication", level: 90 }
]
  },
  {
    title: "Database Systems",
icon: "Database",
skills: [
  { name: "MySQL", level: 85 },
  { name: "SQL", level: 85 },
  { name: "DBMS", level: 88 },
  { name: "Firebase Realtime Database", level: 80 },
  { name: "Cloud Firestore", level: 82 },
  { name: "Database Design", level: 80 },
  { name: "ER Modeling", level: 78 }
]
  },
  {
   title: "Tooling & Platforms",
icon: "Terminal",
skills: [
  { name: "Git & GitHub", level: 85 },
  { name: "Android Studio", level: 90 },
  { name: "VS Code", level: 90 },
  { name: "Firebase", level: 82 },
  { name: "Google Cloud Platform", level: 75 },
  { name: "MySQL Workbench", level: 85 },
  { name: "Docker", level: 65 }
]
  }
];

// Add your own projects to this list. Replace the sample entries below with your real project title, description, features, tech stack, GitHub link, and demo URL.
export const PROJECTS_DATA: Project[] = [
  {
    id: "project-1",
    title: "Smart College Management System",
    subtitle: "Enterprise administration portal",
    description: "An end-to-end management platform designed to automate and streamline academic workflow processes. Features responsive portals for students, faculty, and administration to handle grading, calendars, fee ledgers, and academic reporting.",
    features: [
      "Secure Role-Based access control with JSON Web Tokens (JWT) & Spring Security.",
      "High-performance REST API services mapping academic entities using JPA/Hibernate.",
      "Beautiful admin dashboards built in React and Tailwind displaying student analytics.",
      "Database schema optimized with index tables in MySQL for fast student query retrieval."
    ],
    techStack: ["React.js", "Spring Boot", "Spring Security", "MySQL", "Hibernate", "Tailwind CSS"],
    githubUrl: "https://github.com/channabasava034/smart-college-management-system",
    category: "Full Stack",
    imageUrl: "smart_college_system"
  },
  {
    id: "project-2",
    title: "Halli-Sante Digital App",
    subtitle: "Digital Marketplace for Farmers and Rural Communities",
    description: "A full-stack Android App designed to connect farmers directly with consumers and local vendors. The application enables users to buy and sell agricultural products, access market information, and promote rural businesses through a modern digital marketplace.",

    features: [
      "User-friendly platform for farmers to list and manage agricultural products.",
      "Secure authentication and role-based access for farmers, buyers, and administrators.",
      "Product management system with categories, pricing, and inventory tracking.",
      "Responsive dashboard for managing orders, product listings, and user activities.",
      "Real-time product search and filtering for enhanced user experience.",
      "Modern and mobile-friendly interface accessible across devices."
    ],
    techStack: ["Android Studio", "Java", "Kotlin", "Firebase Auth", "Jetpack Compose", "Firestore database"],
    githubUrl: "https://github.com/channabasava034/HalliSantheMarketplaceApp",
    category: "Android",
    imageUrl: "android_app"
  },
  {
    id: "project-3",
    title: "Multi Human Behavior Analysis System",
    subtitle: "Computer vision analytics pipeline",
    description: "An intelligent artificial vision pipeline focused on reading, categorizing, and reporting continuous human activities in surveillance cameras. Employs machine learning neural networks to catalog behaviors in real-time.",
    features: [
      "Advanced Computer Vision libraries to track postures, movements, and gestures.",
      "Pretrained deep convolutional neural networks (CNNs) mapped for accurate recognition.",
      "Real-time processing framework with visual dashboards representing behavior scores.",
      "Modular python service containerized and ready for edge device deployment."
    ],
    techStack: ["Python", "OpenCV", "TensorFlow", "scikit-learn", "Machine Learning"],
    githubUrl: "https://github.com/channabasava034/emotion_analysis_project",
    category: "Machine Learning",
    imageUrl: "behavior_analysis"
  },

];

export const EXPERIENCE_DATA: Experience[] = [
  {
    company: "MindMatrix",
    role: "Android App Development Intern",
    period: "Feb 2025 - May 2025",
    location: "Bengaluru, India (Remote)",
    responsibilities: [
      "Architected responsive native Android modules with focus on elegant user experience and Material Design paradigms.",
      "Implemented OAuth and secure Firebase email & phone verification pipelines.",
      "Optimized app local cache systems to load images 35% faster and reduce API latency.",
      "Collaborated with QA engineers to draft and run JUnit tests, reducing critical integration bugs.",
      "Mapped, debugged, and documented REST endpoints using Retrofit within Android Studio."
    ],
    skillsLearned: ["Android Development", "Firebase API", "Material UI", "Team Collaboration", "Debugging & Testing"]
  }
];

export const EDUCATION_DATA: Education[] = [
  {
    degree: "Bachelor of Engineering in Computer Science & Engineering",
    college: "ACS College of Engineering",
    university: "Visvesvaraya Technological University (VTU)",
    period: "2022 - 2026 ",
    gpa: "8.6 CGPA",
    details: [
      "Core Courses: Data Structures, Analysis of Algorithms, DBMS, Operating Systems, Computer Networks, Software Engineering.",
      "Active member of the College Developer Club promoting open source and full-stack software practices.",
      "Participated in multiple state-level hackathons and technical symposiums representing campus technologies."
    ]
  }
];

export const CERTIFICATIONS_DATA = [
  {
    title: "Database Management System Part 1",
    issuer: "Infosys Springboard",
    date: "2025"
  },
  {
    title: "Java (Basic) Skill Certification",
    issuer: "HackerRank",
    date: "2025"
  },
  {
    title: "GenAI Powered Data Analytics Job Simulation",
    issuer: "Tata",
    date: "2025"
  },
  {
    title: "Java Software Developer",
    issuer: "Infosys Foundation",
    date: "2025"
  },
  {
    title: "Java Training Certificate",
    issuer: "Spoken Tutorial Project, IIT Bombay",
    date: "2025"
  },
  {
    title: "Google Skills Boost Badges",
    issuer: "Google Cloud Skills Boost",
    date: "2025"
  }
];

export const ACHIEVEMENTS_DATA: Achievement[] = [
  {
    id: "ach-1",
    count: 5,
    suffix: "+",
    title: "Projects Developed",
    description: "Built Android, Full Stack, DBMS, and Machine Learning projects solving real-world problems."
  },
  {
    id: "ach-2",
    count: 10,
    suffix: "k+",
    title: "Salesforce Trailhead Points",
    description: "Earned 10,000 Trailhead points through hands-on learning in cloud technologies and CRM concepts."
  },
  {
    id: "ach-3",
    count: 6,
    suffix: "+",
    title: "Professional Certifications",
    description: "Completed certifications in Java, DBMS, Data Analytics, Cloud Computing, and Software Development."
  },
  {
    id: "ach-4",
    count: 3,
    suffix: "+",
    title: "Google Cloud Skill Badges",
    description: "Earned badges through Google Cloud Skills Boost and completed cloud-based learning paths."
  },
  {
    id: "ach-5",
    count: 1,
    suffix: "+",
    title: "Android Development Internship",
    description: "Completed an Android App Development Internship at MindMatrix.io, gaining hands-on experience in mobile app development, Firebase integration, testing, and deployment."
  }
];