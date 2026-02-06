// Portfolio Data Types

export interface HeroData {
  headline: string;
  subheadline: string;
  ctaPrimary: {
    text: string;
    url: string;
  };
  ctaSecondary: {
    text: string;
    url: string;
  };
  image: string;
}

export interface AboutData {
  name: string;
  professionalSummary: string;
  skills: string[];
  traits: string[];
  image: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface Benefit {
  id: string;
  title: string;
  description: string;
  number: string;
}

export interface Tool {
  id: string;
  name: string;
  icon: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  description: string;
  images: string[];
  thumbnail: string;
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  image: string;
  url?: string;
}

export interface Platform {
  id: string;
  name: string;
  url: string;
  icon: string;
  enabled: boolean;
}

export interface ContactData {
  location: string;
  email: string;
  phone: string;
  ctaMessage: string;
}

export interface ThemeSettings {
  primaryColor: string;
  accentColor: string;
  fontFamily: string;
  sectionSpacing: number;
  buttonStyle: 'rounded' | 'pill' | 'square';
  themeStyle: 'light' | 'dark' | 'auto';
  textColor?: string;
  mutedColor?: string;
  borderColor?: string;
}

export interface BackgroundSettings {
  heroBackground: string;
  aboutBackground: string;
  servicesBackground: string;
  whyHireMeBackground: string;
  portfolioBackground: string;
  certificationsBackground: string;
  contactBackground: string;
  platformsBackground: string;
  toolsBackground: string;
  globalBackground: string;
}

export interface Stat {
  id: string;
  value: string;
  label: string;
}

export interface PortfolioData {
  hero: HeroData;
  about: AboutData;
  services: Service[];
  benefits: Benefit[];
  tools: Tool[];
  portfolio: PortfolioItem[];
  certifications: Certification[];
  platforms: Platform[];
  contact: ContactData;
  stats: Stat[];
  theme: ThemeSettings;
  backgrounds: BackgroundSettings;
}

export interface AdminCredentials {
  username: string;
  password: string;
}

export interface AdminSession {
  isAuthenticated: boolean;
  username: string;
  loginTime: number;
}

// Default data
export const defaultHeroData: HeroData = {
  headline: "Virtual Assistant & Operations Support You Can Rely On",
  subheadline: "Helping entrepreneurs stay organized, productive, and stress-free through admin support and tech-driven systems.",
  ctaPrimary: {
    text: "Hire Me",
    url: "#contact"
  },
  ctaSecondary: {
    text: "View My Work",
    url: "#portfolio"
  },
  image: ""
};

export const defaultAboutData: AboutData = {
  name: "John Enrick M. King",
  professionalSummary: "I specialize in helping business owners reclaim their time by handling the day-to-day operations that keep their business running smoothly. From inbox management to customer support, I bring reliability, discretion, and a proactive approach to every task. With years of experience supporting entrepreneurs and small businesses, I understand the importance of clear communication, attention to detail, and delivering results that exceed expectations.",
  skills: [
    "Inbox & Calendar Management",
    "Customer Support",
    "Data Entry & Research",
    "Project Management",
    "Social Media Management",
    "Bookkeeping Basics"
  ],
  traits: [
    "Reliable & Professional",
    "Tech-Savvy",
    "Flexible & Fast Learner",
    "Detail-Oriented",
    "Proactive Communicator"
  ],
  image: ""
};

export const defaultServices: Service[] = [
  {
    id: "1",
    title: "Inbox & Calendar Management",
    description: "Keep your schedule organized and your communications streamlined. I handle email filtering, appointment scheduling, and reminder management.",
    icon: "Mail"
  },
  {
    id: "2",
    title: "Customer Support",
    description: "Professional, friendly responses to keep your clients happy. I manage inquiries, resolve issues, and maintain positive client relationships.",
    icon: "MessageCircle"
  },
  {
    id: "3",
    title: "Data Entry & Research",
    description: "Accurate data handling and insightful research support. From database management to market research, I ensure precision in every task.",
    icon: "Database"
  },
  {
    id: "4",
    title: "Project Management",
    description: "Coordinate tasks, track progress, and ensure deadlines are met. I use modern tools to keep your projects on schedule.",
    icon: "ClipboardList"
  },
  {
    id: "5",
    title: "Social Media Management",
    description: "Schedule posts, engage with followers, and maintain your brand presence across social platforms.",
    icon: "Share2"
  },
  {
    id: "6",
    title: "Administrative Support",
    description: "Document preparation, travel arrangements, expense tracking, and all the behind-the-scenes tasks that keep your business running.",
    icon: "FileText"
  }
];

export const defaultBenefits: Benefit[] = [
  {
    id: "1",
    number: "01",
    title: "Reliable & Professional",
    description: "I meet deadlines and maintain high standards in every task. You can count on consistent, quality work delivered on time."
  },
  {
    id: "2",
    number: "02",
    title: "Tech-Savvy",
    description: "Proficient with modern tools like ClickUp, Slack, Notion, Asana, Trello, Google Workspace, and Microsoft Office."
  },
  {
    id: "3",
    number: "03",
    title: "Flexible & Fast Learner",
    description: "I adapt quickly to your specific workflow and tools, minimizing onboarding time and maximizing productivity."
  }
];

export const defaultTools: Tool[] = [
  { id: "1", name: "Slack", icon: "" },
  { id: "2", name: "Notion", icon: "" },
  { id: "3", name: "ClickUp", icon: "" },
  { id: "4", name: "Asana", icon: "" },
  { id: "5", name: "Trello", icon: "" },
  { id: "6", name: "Google Workspace", icon: "" },
  { id: "7", name: "Microsoft Office", icon: "" },
  { id: "8", name: "Zoom", icon: "" }
];

export const defaultPortfolio: PortfolioItem[] = [
  {
    id: "1",
    title: "Inbox Zero for a Coaching Business",
    category: "Inbox Management",
    description: "Transformed a cluttered inbox into an organized system with labels, filters, and automated responses. Reduced response time by 60%.",
    images: [],
    thumbnail: ""
  },
  {
    id: "2",
    title: "Calendar Optimization for a Consultant",
    category: "Calendar Management",
    description: "Streamlined scheduling process, implemented automated reminders, and reduced no-shows by 40%.",
    images: [],
    thumbnail: ""
  },
  {
    id: "3",
    title: "Customer Support System Setup",
    category: "Customer Support",
    description: "Built a comprehensive FAQ database and response templates, improving customer satisfaction scores by 25%.",
    images: [],
    thumbnail: ""
  },
  {
    id: "4",
    title: "Social Media Content Calendar",
    category: "Social Media",
    description: "Created a 3-month content calendar with scheduled posts, increasing engagement by 35%.",
    images: [],
    thumbnail: ""
  }
];

export const defaultCertifications: Certification[] = [
  {
    id: "1",
    title: "Virtual Assistant Mastery",
    issuer: "Udemy",
    date: "2024",
    image: "",
    url: ""
  },
  {
    id: "2",
    "title": "Google Workspace Certification",
    issuer: "Google",
    date: "2024",
    image: "",
    url: ""
  }
];

export const defaultPlatforms: Platform[] = [
  {
    id: "1",
    name: "Upwork",
    url: "https://upwork.com",
    icon: "",
    enabled: true
  },
  {
    id: "2",
    name: "LinkedIn",
    url: "https://linkedin.com",
    icon: "",
    enabled: true
  },
  {
    id: "3",
    name: "Fiverr",
    url: "https://fiverr.com",
    icon: "",
    enabled: false
  }
];

export const defaultContact: ContactData = {
  location: "Remote - Philippines",
  email: "johnenrick.king@email.com",
  phone: "+63 XXX XXX XXXX",
  ctaMessage: "Ready to streamline your business operations? Let's discuss how I can help you save time and increase productivity."
};

export const defaultTheme: ThemeSettings = {
  primaryColor: "#1a2b4c",
  accentColor: "#4a6fa5",
  fontFamily: "Inter",
  sectionSpacing: 120,
  buttonStyle: "pill",
  themeStyle: "light",
  textColor: "#333333",
  mutedColor: "#888888",
  borderColor: "#e0e0e0"
};

export const defaultBackgrounds: BackgroundSettings = {
  heroBackground: "",
  aboutBackground: "",
  servicesBackground: "",
  whyHireMeBackground: "",
  portfolioBackground: "",
  certificationsBackground: "",
  contactBackground: "",
  platformsBackground: "",
  toolsBackground: "",
  globalBackground: ""
};

export const defaultStats: Stat[] = [
  { id: "1", value: "50+", label: "Clients Served" },
  { id: "2", value: "5+", label: "Years Experience" },
  { id: "3", value: "100%", label: "Satisfaction Rate" },
  { id: "4", value: "24h", label: "Response Time" }
];

export const defaultPortfolioData: PortfolioData = {
  hero: defaultHeroData,
  about: defaultAboutData,
  services: defaultServices,
  benefits: defaultBenefits,
  tools: defaultTools,
  portfolio: defaultPortfolio,
  certifications: defaultCertifications,
  platforms: defaultPlatforms,
  contact: defaultContact,
  stats: defaultStats,
  theme: defaultTheme,
  backgrounds: defaultBackgrounds
};
