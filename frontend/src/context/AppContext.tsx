import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { api, ChildProfile, ParentUser } from '../api/client';
import { playGentleChime, speakSpanish } from '../utils/speech';

export type ViewportMode = 'full' | 'tablet' | 'phone';

interface DraftChild {
  nickname: string;
  avatar_id: string;
  favorite_color: string;
}

interface AppContextValue {
  parent: ParentUser | null;
  profiles: ChildProfile[];
  activeChild: ChildProfile | null;
  loading: boolean;
  parentUnlocked: boolean;
  viewportMode: ViewportMode;
  draftChild: DraftChild;
  setDraftChild: React.Dispatch<React.SetStateAction<DraftChild>>;
  setViewportMode: (mode: ViewportMode) => void;
  unlockParentArea: () => void;
  lockParentArea: () => void;
  setActiveChildId: (id: number) => void;
  refreshSession: () => Promise<void>;
  loginDemo: () => Promise<ChildProfile[]>;
  loginParent: (email: string, password: string) => Promise<ChildProfile[]>;
  registerParent: (payload: {
    full_name: string;
    email: string;
    password: string;
    parental_pin: string;
  }) => Promise<void>;
  logout: () => void;
  updateActiveChildStars: (newStars: number) => void;
  speak: (text: string) => void;
  chime: (kind?: 'tap' | 'success' | 'retry') => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [parent, setParent] = useState<ParentUser | null>(null);
  const [profiles, setProfiles] = useState<ChildProfile[]>([]);
  const [activeChildId, setActiveChildIdState] = useState<number | null>(() => {
    const saved = localStorage.getItem('tp_active_child');
    return saved ? Number(saved) : null;
  });
  const [loading, setLoading] = useState<boolean>(true);
  const [parentUnlocked, setParentUnlocked] = useState<boolean>(false);
  const [viewportMode, setViewportMode] = useState<ViewportMode>('full');
  const [draftChild, setDraftChild] = useState<DraftChild>({
    nickname: '',
    avatar_id: 'trina-explorer',
    favorite_color: '#FF7A2F',
  });

  const activeChild = profiles.find((p) => p.id === activeChildId) || profiles[0] || null;

  const setActiveChildId = useCallback((id: number) => {
    setActiveChildIdState(id);
    localStorage.setItem('tp_active_child', String(id));
  }, []);

  const refreshSession = useCallback(async () => {
    const token = api.getToken();
    if (!token) {
      setParent(null);
      setProfiles([]);
      setLoading(false);
      return;
    }
    try {
      const [me, list] = await Promise.all([api.getMe(), api.getProfiles()]);
      setParent(me);
      setProfiles(list);
      if (list.length > 0 && !list.some((c) => c.id === activeChildId)) {
        setActiveChildId(list[0].id);
      }
    } catch {
      api.setToken(null);
      setParent(null);
      setProfiles([]);
    } finally {
      setLoading(false);
    }
  }, [activeChildId, setActiveChildId]);

  useEffect(() => {
    refreshSession();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const loginDemo = async () => {
    const res = await api.demoLogin();
    api.setToken(res.access_token);
    setParent(res.parent);
    const list = await api.getProfiles();
    setProfiles(list);
    if (list[0]) setActiveChildId(list[0].id);
    setParentUnlocked(false);
    return list;
  };

  const loginParent = async (email: string, password: string) => {
    const res = await api.login({ email, password });
    api.setToken(res.access_token);
    setParent(res.parent);
    const list = await api.getProfiles();
    setProfiles(list);
    if (list[0]) setActiveChildId(list[0].id);
    setParentUnlocked(false);
    return list;
  };

  const registerParent = async (payload: {
    full_name: string;
    email: string;
    password: string;
    parental_pin: string;
  }) => {
    const res = await api.register(payload);
    api.setToken(res.access_token);
    setParent(res.parent);
    setProfiles([]);
    setParentUnlocked(true);
  };

  const logout = () => {
    api.setToken(null);
    localStorage.removeItem('tp_active_child');
    setParent(null);
    setProfiles([]);
    setParentUnlocked(false);
  };

  const updateActiveChildStars = (newStars: number) => {
    if (!activeChild) return;
    setProfiles((prev) => prev.map((c) => (c.id === activeChild.id ? { ...c, stars_count: newStars } : c)));
  };

  const speak = useCallback(
    (text: string) => {
      speakSpanish(text, {
        enabled: activeChild?.audio_enabled ?? true,
        speed: activeChild?.narration_speed ?? 'normal',
      });
    },
    [activeChild?.audio_enabled, activeChild?.narration_speed]
  );

  const chime = useCallback(
    (kind: 'tap' | 'success' | 'retry' = 'tap') => {
      playGentleChime(kind, activeChild?.audio_enabled ?? true);
    },
    [activeChild?.audio_enabled]
  );

  return (
    <AppContext.Provider
      value={{
        parent,
        profiles,
        activeChild,
        loading,
        parentUnlocked,
        viewportMode,
        draftChild,
        setDraftChild,
        setViewportMode,
        unlockParentArea: () => setParentUnlocked(true),
        lockParentArea: () => setParentUnlocked(false),
        setActiveChildId,
        refreshSession,
        loginDemo,
        loginParent,
        registerParent,
        logout,
        updateActiveChildStars,
        speak,
        chime,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp debe usarse dentro de AppProvider');
  return ctx;
}
