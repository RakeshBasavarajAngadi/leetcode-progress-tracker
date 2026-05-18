import React, { createContext, useContext, useState, useCallback } from 'react';
import { useLocalStorage } from '../hooks/useUtilHooks';

/**
 * SettingsContext — Centralized user preferences management.
 * Manages notification settings, display preferences, and app-wide config.
 */
const SettingsContext = createContext();

export const useSettings = () => useContext(SettingsContext);

const DEFAULT_SETTINGS = {
  // Notifications
  enableNotifications: true,
  streakReminders: true,
  contestReminders: true,
  achievementAlerts: true,
  
  // Display
  compactMode: false,
  showWelcomeBanner: true,
  animationsEnabled: true,
  
  // Dashboard
  defaultSort: 'latest',
  defaultDifficultyFilter: 'All',
  problemsPerPage: 50,
  
  // Privacy
  showProfilePublic: false,
};

export const SettingsProvider = ({ children }) => {
  const [settings, setSettings] = useLocalStorage('leettracker-settings', DEFAULT_SETTINGS);

  const updateSetting = useCallback((key, value) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  }, [setSettings]);

  const updateSettings = useCallback((newSettings) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
  }, [setSettings]);

  const resetSettings = useCallback(() => {
    setSettings(DEFAULT_SETTINGS);
  }, [setSettings]);

  return (
    <SettingsContext.Provider value={{
      settings,
      updateSetting,
      updateSettings,
      resetSettings,
    }}>
      {children}
    </SettingsContext.Provider>
  );
};
