import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type { 
  PortfolioData, 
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
  AdminSession,
  Stat
} from '@/types';
import * as storage from '@/data/storage';

interface PortfolioContextType {
  data: PortfolioData;
  isLoading: boolean;
  isAdmin: boolean;
  session: AdminSession | null;
  login: (username: string, password: string) => boolean;
  logout: () => void;
  changePassword: (currentPassword: string, newPassword: string) => boolean;
  
  // Update functions
  updateHero: (hero: HeroData) => void;
  updateAbout: (about: AboutData) => void;
  updateServices: (services: Service[]) => void;
  updateBenefits: (benefits: Benefit[]) => void;
  updateTools: (tools: Tool[]) => void;
  updatePortfolio: (portfolio: PortfolioItem[]) => void;
  updateCertifications: (certifications: Certification[]) => void;
  updatePlatforms: (platforms: Platform[]) => void;
  updateContact: (contact: ContactData) => void;
  updateStats: (stats: Stat[]) => void;
  updateTheme: (theme: ThemeSettings) => void;
  updateBackgrounds: (backgrounds: BackgroundSettings) => void;
  
  // Utility functions
  refreshData: () => void;
  exportData: () => string;
  importData: (jsonString: string) => boolean;
  resetToDefaults: () => void;
}

const PortfolioContext = createContext<PortfolioContextType | undefined>(undefined);

export function PortfolioProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<PortfolioData>(storage.getPortfolioData());
  const [isLoading, setIsLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [session, setSession] = useState<AdminSession | null>(null);

  // Initialize on mount
  useEffect(() => {
    storage.initializeStorage();
    setData(storage.getPortfolioData());
    
    // Check for existing session
    const existingSession = storage.getSession();
    if (existingSession && storage.isAuthenticated()) {
      setIsAdmin(true);
      setSession(existingSession);
    }
    
    setIsLoading(false);
  }, []);

  const login = useCallback((username: string, password: string): boolean => {
    if (storage.validateLogin(username, password)) {
      const newSession = storage.createSession(username);
      setIsAdmin(true);
      setSession(newSession);
      return true;
    }
    return false;
  }, []);

  const logout = useCallback(() => {
    storage.clearSession();
    setIsAdmin(false);
    setSession(null);
  }, []);

  const handleChangePassword = useCallback((currentPassword: string, newPassword: string): boolean => {
    return storage.changePassword(currentPassword, newPassword);
  }, []);

  const refreshData = useCallback(() => {
    setData(storage.getPortfolioData());
  }, []);

  // Update functions
  const updateHero = useCallback((hero: HeroData) => {
    storage.updateHero(hero);
    refreshData();
  }, [refreshData]);

  const updateAbout = useCallback((about: AboutData) => {
    storage.updateAbout(about);
    refreshData();
  }, [refreshData]);

  const updateServices = useCallback((services: Service[]) => {
    storage.updateServices(services);
    refreshData();
  }, [refreshData]);

  const updateBenefits = useCallback((benefits: Benefit[]) => {
    storage.updateBenefits(benefits);
    refreshData();
  }, [refreshData]);

  const updateTools = useCallback((tools: Tool[]) => {
    storage.updateTools(tools);
    refreshData();
  }, [refreshData]);

  const updatePortfolio = useCallback((portfolio: PortfolioItem[]) => {
    storage.updatePortfolio(portfolio);
    refreshData();
  }, [refreshData]);

  const updateCertifications = useCallback((certifications: Certification[]) => {
    storage.updateCertifications(certifications);
    refreshData();
  }, [refreshData]);

  const updatePlatforms = useCallback((platforms: Platform[]) => {
    storage.updatePlatforms(platforms);
    refreshData();
  }, [refreshData]);

  const updateContact = useCallback((contact: ContactData) => {
    storage.updateContact(contact);
    refreshData();
  }, [refreshData]);

  const updateStats = useCallback((stats: Stat[]) => {
    storage.updateStats(stats);
    refreshData();
  }, [refreshData]);

  const updateTheme = useCallback((theme: ThemeSettings) => {
    storage.updateTheme(theme);
    refreshData();
  }, [refreshData]);

  const updateBackgrounds = useCallback((backgrounds: BackgroundSettings) => {
    storage.updateBackgrounds(backgrounds);
    refreshData();
  }, [refreshData]);

  const exportData = useCallback(() => {
    return storage.exportData();
  }, []);

  const importData = useCallback((jsonString: string): boolean => {
    const success = storage.importData(jsonString);
    if (success) {
      refreshData();
    }
    return success;
  }, [refreshData]);

  const resetToDefaults = useCallback(() => {
    storage.resetToDefaults();
    refreshData();
  }, [refreshData]);

  const value: PortfolioContextType = {
    data,
    isLoading,
    isAdmin,
    session,
    login,
    logout,
    changePassword: handleChangePassword,
    updateHero,
    updateAbout,
    updateServices,
    updateBenefits,
    updateTools,
    updatePortfolio,
    updateCertifications,
    updatePlatforms,
    updateContact,
    updateStats,
    updateTheme,
    updateBackgrounds,
    refreshData,
    exportData,
    importData,
    resetToDefaults
  };

  return (
    <PortfolioContext.Provider value={value}>
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  const context = useContext(PortfolioContext);
  if (context === undefined) {
    throw new Error('usePortfolio must be used within a PortfolioProvider');
  }
  return context;
}
