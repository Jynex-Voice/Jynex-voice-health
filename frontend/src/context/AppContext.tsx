"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export type LanguageCode = "en" | "hi" | "gu";

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  age: string;
  bloodGroup: string;
  allergies: string;
  conditions: string;
  medications: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  time: string;
  read: boolean;
}

interface AppContextType {
  user: UserProfile | null;
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  notifications: NotificationItem[];
  markAllRead: () => void;
  loginDemo: (name: string, email: string, phone?: string) => void;
  updateProfile: (updates: Partial<UserProfile>) => void;
  logout: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const STORAGE_KEY = "jynex_patient_profile";

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<LanguageCode>("en");
  const [user, setUser] = useState<UserProfile | null>(null);
  const [notifications, setNotifications] = useState<NotificationItem[]>([
    { id: "1", title: "Welcome to Jynex Virtual Clinic", time: "Just now", read: false },
    { id: "2", title: "Voice AI Assistant is ready", time: "2m ago", read: false },
  ]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        setUser(JSON.parse(saved));
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const loginDemo = (name: string, email: string, phone = "") => {
    const cleanName = name.trim() || email.split("@")[0];
    setUser((prev) => {
      const nextUser: UserProfile = {
        name: cleanName,
        email: email.trim(),
        phone: phone.trim() || prev?.phone || "",
        age: prev?.email === email.trim() ? prev.age : "",
        bloodGroup: prev?.email === email.trim() ? prev.bloodGroup : "",
        allergies: prev?.email === email.trim() ? prev.allergies : "",
        conditions: prev?.email === email.trim() ? prev.conditions : "",
        medications: prev?.email === email.trim() ? prev.medications : "",
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextUser));
      return nextUser;
    });
  };

  const updateProfile = (updates: Partial<UserProfile>) => {
    setUser((prev) => {
      const base: UserProfile = prev || {
        name: "",
        email: "",
        phone: "",
        age: "",
        bloodGroup: "",
        allergies: "",
        conditions: "",
        medications: "",
      };
      const updated = { ...base, ...updates };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });
  };

  const logout = () => {
    localStorage.removeItem(STORAGE_KEY);
    setUser(null);
  };

  return (
    <AppContext.Provider
      value={{
        user,
        language,
        setLanguage,
        notifications,
        markAllRead,
        loginDemo,
        updateProfile,
        logout,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
};