import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { updatesService } from '../services/updatesService';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [hasSeenSplash, setHasSeenSplash] = useState(false);
  const [updates, setUpdates] = useState([]);
  const [readIds, setReadIds] = useState({});
  const [updatesLoading, setUpdatesLoading] = useState(true);
  const [preferences, setPreferences] = useState({
    firmAnnouncements: true,
    portfolioNotices: true,
    emailDigest: false,
    biometricPrompt: false,
  });
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message, tone = 'info') => {
    setToast({ id: Date.now(), message, tone });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 2800);
    return () => clearTimeout(timer);
  }, [toast]);

  const loadUpdates = useCallback(async () => {
    setUpdatesLoading(true);
    try {
      const list = await updatesService.fetchUpdates();
      setUpdates(list);
      setReadIds((prev) => {
        if (Object.keys(prev).length > 0) return prev;
        const initial = {};
        list.forEach((item) => {
          initial[item.id] = Boolean(item.defaultRead);
        });
        return initial;
      });
    } finally {
      setUpdatesLoading(false);
    }
  }, []);

  useEffect(() => {
    loadUpdates();
  }, [loadUpdates]);

  const markAsRead = (id) => {
    setReadIds((prev) => ({ ...prev, [id]: true }));
  };

  const toggleRead = (id) => {
    setReadIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const markAllRead = () => {
    const next = {};
    updates.forEach((item) => {
      next[item.id] = true;
    });
    setReadIds(next);
    showToast('All updates marked as read');
  };

  const unreadCount = updates.filter((u) => !readIds[u.id]).length;

  const updatePreference = (key) => {
    setPreferences((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <AppContext.Provider
      value={{
        hasSeenSplash,
        setHasSeenSplash,
        updates,
        readIds,
        unreadCount,
        updatesLoading,
        markAsRead,
        toggleRead,
        markAllRead,
        preferences,
        updatePreference,
        toast,
        showToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
