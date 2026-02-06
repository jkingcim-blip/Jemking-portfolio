import type { 
  PortfolioData, 
  AdminCredentials,
  AdminSession,
  HeroData,
  AboutData,
  Service,
  Benefit,
  Tool,
  PortfolioItem,
  Certification,
  Platform,
  ContactData,
  ThemeSettings,
  BackgroundSettings,
  Stat
} from '@/types';
import { defaultPortfolioData } from '@/types';

const STORAGE_KEY = 'portfolio_data_v1';
const ADMIN_KEY = 'portfolio_admin_v1';
const SESSION_KEY = 'portfolio_session_v1';

// Default admin credentials
const DEFAULT_CREDENTIALS: AdminCredentials = {
  username: 'admin',
  password: 'admin'
};

// Initialize storage with default data
export const initializeStorage = (): void => {
  if (!localStorage.getItem(STORAGE_KEY)) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultPortfolioData));
  }
  if (!localStorage.getItem(ADMIN_KEY)) {
    localStorage.setItem(ADMIN_KEY, JSON.stringify(DEFAULT_CREDENTIALS));
  }
};

// Get all portfolio data
export const getPortfolioData = (): PortfolioData => {
  const data = localStorage.getItem(STORAGE_KEY);
  if (!data) {
    initializeStorage();
    return defaultPortfolioData;
  }
  return { ...defaultPortfolioData, ...JSON.parse(data) };
};

// Save all portfolio data
export const savePortfolioData = (data: PortfolioData): void => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
};

// Update specific section
export const updateHero = (hero: HeroData): void => {
  const data = getPortfolioData();
  data.hero = hero;
  savePortfolioData(data);
};

export const updateAbout = (about: AboutData): void => {
  const data = getPortfolioData();
  data.about = about;
  savePortfolioData(data);
};

export const updateServices = (services: Service[]): void => {
  const data = getPortfolioData();
  data.services = services;
  savePortfolioData(data);
};

export const updateBenefits = (benefits: Benefit[]): void => {
  const data = getPortfolioData();
  data.benefits = benefits;
  savePortfolioData(data);
};

export const updateTools = (tools: Tool[]): void => {
  const data = getPortfolioData();
  data.tools = tools;
  savePortfolioData(data);
};

export const updatePortfolio = (portfolio: PortfolioItem[]): void => {
  const data = getPortfolioData();
  data.portfolio = portfolio;
  savePortfolioData(data);
};

export const updateCertifications = (certifications: Certification[]): void => {
  const data = getPortfolioData();
  data.certifications = certifications;
  savePortfolioData(data);
};

export const updatePlatforms = (platforms: Platform[]): void => {
  const data = getPortfolioData();
  data.platforms = platforms;
  savePortfolioData(data);
};

export const updateContact = (contact: ContactData): void => {
  const data = getPortfolioData();
  data.contact = contact;
  savePortfolioData(data);
};

export const updateStats = (stats: Stat[]): void => {
  const data = getPortfolioData();
  data.stats = stats;
  savePortfolioData(data);
};

export const updateTheme = (theme: ThemeSettings): void => {
  const data = getPortfolioData();
  data.theme = theme;
  savePortfolioData(data);
};

export const updateBackgrounds = (backgrounds: BackgroundSettings): void => {
  const data = getPortfolioData();
  data.backgrounds = backgrounds;
  savePortfolioData(data);
};

// Admin authentication
export const getAdminCredentials = (): AdminCredentials => {
  const creds = localStorage.getItem(ADMIN_KEY);
  if (!creds) {
    localStorage.setItem(ADMIN_KEY, JSON.stringify(DEFAULT_CREDENTIALS));
    return DEFAULT_CREDENTIALS;
  }
  return JSON.parse(creds);
};

export const updateAdminCredentials = (credentials: AdminCredentials): void => {
  localStorage.setItem(ADMIN_KEY, JSON.stringify(credentials));
};

export const validateLogin = (username: string, password: string): boolean => {
  const creds = getAdminCredentials();
  return creds.username === username && creds.password === password;
};

export const changePassword = (currentPassword: string, newPassword: string): boolean => {
  const creds = getAdminCredentials();
  if (creds.password !== currentPassword) {
    return false;
  }
  creds.password = newPassword;
  updateAdminCredentials(creds);
  return true;
};

// Session management
export const createSession = (username: string): AdminSession => {
  const session: AdminSession = {
    isAuthenticated: true,
    username,
    loginTime: Date.now()
  };
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  return session;
};

export const getSession = (): AdminSession | null => {
  const session = localStorage.getItem(SESSION_KEY);
  if (!session) return null;
  return JSON.parse(session);
};

export const clearSession = (): void => {
  localStorage.removeItem(SESSION_KEY);
};

export const isAuthenticated = (): boolean => {
  const session = getSession();
  if (!session) return false;
  
  // Check if session is expired (24 hours)
  const maxAge = 24 * 60 * 60 * 1000;
  if (Date.now() - session.loginTime > maxAge) {
    clearSession();
    return false;
  }
  
  return session.isAuthenticated;
};

// Image storage helper
export const storeImage = (key: string, imageData: string): void => {
  localStorage.setItem(`img_${key}`, imageData);
};

export const getImage = (key: string): string | null => {
  return localStorage.getItem(`img_${key}`);
};

export const removeImage = (key: string): void => {
  localStorage.removeItem(`img_${key}`);
};

// Export/Import functionality
export const exportData = (): string => {
  const data = getPortfolioData();
  return JSON.stringify(data, null, 2);
};

export const importData = (jsonString: string): boolean => {
  try {
    const data = JSON.parse(jsonString);
    savePortfolioData(data);
    return true;
  } catch (e) {
    return false;
  }
};

// Reset to defaults
export const resetToDefaults = (): void => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultPortfolioData));
};
