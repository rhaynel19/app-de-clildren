import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Award,
  BarChart3,
  CreditCard,
  Home,
  LayoutGrid,
  Monitor,
  Settings,
  Shield,
  Smartphone,
  Star,
  Tablet,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { api } from '../api/client';
import { useApp, ViewportMode } from '../context/AppContext';
import { ParentalGateModal } from './ParentalGateModal';

export const DemoFrameWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { viewportMode, setViewportMode } = useApp();

  const frameClass =
    viewportMode === 'phone'
      ? 'max-w-[430px] mx-auto my-3 rounded-[36px] border-[8px] border-slate-800 shadow-2xl min-h-[calc(100vh-1.5rem)] overflow-x-hidden bg-[#FFFDF8]'
      : viewportMode === 'tablet'
        ? 'max-w-[840px] mx-auto my-3 rounded-[28px] border-[8px] border-slate-800 shadow-2xl min-h-[calc(100vh-1.5rem)] overflow-x-hidden bg-[#FFFDF8]'
        : 'min-h-screen bg-[#FFFDF8]';

  const modeBtn = (mode: ViewportMode, label: string, Icon: React.FC<{ className?: string }>) => (
    <button
      type="button"
      onClick={() => setViewportMode(mode)}
      className={`flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-xs font-bold cursor-pointer transition ${
        viewportMode === mode ? 'bg-slate-800 text-white' : 'text-slate-600 hover:bg-slate-200'
      }`}
    >
      <Icon className="w-3.5 h-3.5" />
      <span className="hidden sm:inline">{label}</span>
    </button>
  );

  return (
    <div className={viewportMode === 'full' ? 'bg-[#FFFDF8] min-h-screen' : 'bg-slate-200 min-h-screen py-1 px-2'}>
      <div className="fixed bottom-3 right-3 z-40 hidden md:flex items-center gap-1 bg-white/90 backdrop-blur border border-slate-200 rounded-2xl p-1 shadow-md">
        {modeBtn('full', 'Completa', Monitor)}
        {modeBtn('tablet', 'Tablet', Tablet)}
        {modeBtn('phone', 'Móvil', Smartphone)}
      </div>
      <div className={frameClass}>{children}</div>
    </div>
  );
};

export const KidLayout: React.FC<{
  title?: string;
  backTo?: string;
  children: React.ReactNode;
}> = ({ title, backTo, children }) => {
  const navigate = useNavigate();
  const { activeChild, parent, parentUnlocked, refreshSession, chime } = useApp();
  const [gateOpen, setGateOpen] = useState(false);

  const handleToggleAudio = async () => {
    if (!activeChild) return;
    chime('tap');
    await api.updateProfile(activeChild.id, { audio_enabled: !activeChild.audio_enabled });
    await refreshSession();
  };

  const openParentArea = () => {
    if (parentUnlocked) {
      navigate('/parent');
    } else {
      setGateOpen(true);
    }
  };

  return (
    <div className="min-h-full flex flex-col">
      <header className="sticky top-0 z-30 bg-[#FFFDF8]/95 backdrop-blur border-b-2 border-[#F1EAE0] px-4 py-3">
        <div className="max-w-5xl mx-auto flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            {backTo ? (
              <button
                type="button"
                onClick={() => {
                  chime('tap');
                  navigate(backTo);
                }}
                className="w-11 h-11 rounded-2xl bg-white border-2 border-slate-200 border-b-4 flex items-center justify-center text-slate-700 hover:bg-slate-50 tactile-btn cursor-pointer"
                aria-label="Volver"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
            ) : (
              <Link
                to="/kid"
                className="flex items-center gap-2 font-display font-bold text-lg text-[#1E293B]"
              >
                <span className="w-10 h-10 rounded-2xl bg-[#FF7A2F] text-white flex items-center justify-center text-xl shadow-sm">
                  ∆
                </span>
                <span className="hidden sm:inline">Trin∆lize Pequeños</span>
              </Link>
            )}
            {title && <h1 className="font-display text-lg sm:text-xl font-bold text-slate-800 truncate">{title}</h1>}
          </div>

          <div className="flex items-center gap-2">
            {activeChild && (
              <>
                <Link
                  to="/kid/rewards"
                  onClick={() => chime('tap')}
                  className="flex items-center gap-1.5 bg-amber-100 border-2 border-amber-300 text-amber-900 font-bold px-3 py-1.5 rounded-2xl text-sm sm:text-base tactile-btn"
                >
                  <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
                  <span>{activeChild.stars_count}</span>
                </Link>

                <button
                  type="button"
                  onClick={handleToggleAudio}
                  className="w-10 h-10 rounded-2xl bg-white border-2 border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-50 cursor-pointer"
                  title={activeChild.audio_enabled ? 'Silenciar voz' : 'Activar voz'}
                  aria-label="Alternar audio"
                >
                  {activeChild.audio_enabled ? <Volume2 className="w-5 h-5 text-[#2596FF]" /> : <VolumeX className="w-5 h-5" />}
                </button>
              </>
            )}

            {parent && (
              <button
                type="button"
                onClick={openParentArea}
                className="flex items-center gap-1.5 px-3 py-2 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs sm:text-sm cursor-pointer"
                title="Área protegida para padres y tutores"
              >
                <Shield className="w-4 h-4 text-[#2596FF]" />
                <span className="hidden sm:inline">Padres</span>
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-5 pb-24">{children}</main>

      <nav className="sticky bottom-0 z-30 bg-white/95 backdrop-blur border-t-2 border-[#F1EAE0] px-3 py-2">
        <div className="max-w-md mx-auto flex items-center justify-around">
          <Link
            to="/kid"
            onClick={() => chime('tap')}
            className="flex flex-col items-center gap-0.5 px-4 py-1.5 rounded-2xl text-slate-700 hover:bg-orange-50 font-bold text-xs"
          >
            <Home className="w-5 h-5 text-[#FF7A2F]" />
            <span>Inicio</span>
          </Link>
          <Link
            to="/kid/library"
            onClick={() => chime('tap')}
            className="flex flex-col items-center gap-0.5 px-4 py-1.5 rounded-2xl text-slate-700 hover:bg-blue-50 font-bold text-xs"
          >
            <LayoutGrid className="w-5 h-5 text-[#2596FF]" />
            <span>Actividades</span>
          </Link>
          <Link
            to="/kid/rewards"
            onClick={() => chime('tap')}
            className="flex flex-col items-center gap-0.5 px-4 py-1.5 rounded-2xl text-slate-700 hover:bg-amber-50 font-bold text-xs"
          >
            <Award className="w-5 h-5 text-amber-500" />
            <span>Logros</span>
          </Link>
        </div>
      </nav>

      <ParentalGateModal
        open={gateOpen}
        onClose={() => setGateOpen(false)}
        onSuccess={() => {
          setGateOpen(false);
          navigate('/parent');
        }}
      />
    </div>
  );
};

export const ParentLayout: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { parent, lockParentArea, logout } = useApp();

  const navItems = [
    { to: '/parent', label: 'Resumen', icon: BarChart3 },
    { to: '/parent/progress', label: 'Seguimiento', icon: Award },
    { to: '/parent/subscription', label: 'Planes', icon: CreditCard },
    { to: '/parent/settings', label: 'Seguridad', icon: Settings },
  ];

  return (
    <div className="min-h-full bg-slate-50 flex flex-col">
      <header className="bg-white border-b border-slate-200 px-4 py-3 sticky top-0 z-30">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="w-9 h-9 rounded-xl bg-[#2596FF] text-white font-display font-bold flex items-center justify-center">
              ∆
            </span>
            <div>
              <h1 className="font-display text-lg font-bold text-slate-800 leading-tight">{title}</h1>
              <p className="text-xs text-slate-500">
                Panel Parental · {parent?.full_name} ({parent?.plan_code.toUpperCase()})
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                lockParentArea();
                navigate('/kid');
              }}
              className="px-3.5 py-2 rounded-xl bg-[#FF7A2F] hover:bg-[#D95B16] text-white font-bold text-xs sm:text-sm cursor-pointer"
            >
              Modo Niño
            </button>
            <button
              type="button"
              onClick={() => {
                logout();
                navigate('/');
              }}
              className="px-3 py-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-100 font-bold text-xs sm:text-sm cursor-pointer"
            >
              Salir
            </button>
          </div>
        </div>

        <div className="max-w-6xl mx-auto mt-3 flex gap-2 overflow-x-auto pb-1">
          {navItems.map(({ to, label, icon: Icon }) => {
            const active = pathname === to;
            return (
              <Link
                key={to}
                to={to}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-bold whitespace-nowrap transition ${
                  active ? 'bg-blue-50 text-[#2596FF] border border-blue-200' : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{label}</span>
              </Link>
            );
          })}
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-6">{children}</main>
    </div>
  );
};
