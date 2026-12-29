import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Award, BookOpen, Heart, LayoutGrid, MessageCircle, Puzzle, Sparkles } from 'lucide-react';
import { KidLayout } from '../components/AppShell';
import { TrinaMascot } from '../components/TrinaMascot';
import { WordIllustration } from '../components/WordIllustration';
import { useApp } from '../context/AppContext';

export const KidHomePage: React.FC = () => {
  const navigate = useNavigate();
  const { activeChild, profiles, setActiveChildId, chime, speak } = useApp();

  useEffect(() => {
    if (!activeChild && profiles.length === 0) {
      navigate('/onboarding/profile');
    }
  }, [activeChild, profiles.length, navigate]);

  const modules = [
    {
      to: '/kid/vocabulary',
      title: 'Mi primer vocabulario',
      subtitle: '100 palabras con dibujos y voz',
      badge: '9 categorías',
      bg: 'bg-gradient-to-br from-[#FFF3E6] to-[#FFE4C7]',
      border: 'border-[#FDBA74] border-b-[#F97316]',
      iconBg: 'bg-[#FF7A2F]',
      Icon: BookOpen,
    },
    {
      to: '/kid/language',
      title: 'Hablo y me expreso',
      subtitle: 'Frases, cuentos y preguntas',
      badge: '30 juegos',
      bg: 'bg-gradient-to-br from-[#EBF5FF] to-[#D6EBFF]',
      border: 'border-[#93C5FD] border-b-[#2596FF]',
      iconBg: 'bg-[#2596FF]',
      Icon: MessageCircle,
    },
    {
      to: '/kid/logic',
      title: 'Pienso y descubro',
      subtitle: 'Memoria, rompecabezas y lógica',
      badge: '14 retos',
      bg: 'bg-gradient-to-br from-[#ECFDF5] to-[#D1FAE5]',
      border: 'border-[#6EE7B7] border-b-[#14B88A]',
      iconBg: 'bg-[#14B88A]',
      Icon: Puzzle,
    },
    {
      to: '/kid/emotions',
      title: 'Mis emociones',
      subtitle: 'Sentimientos, calma y empatía',
      badge: '5 emociones',
      bg: 'bg-gradient-to-br from-[#F5F3FF] to-[#EDE9FE]',
      border: 'border-[#C4B5FD] border-b-[#8B5CF6]',
      iconBg: 'bg-[#8B5CF6]',
      Icon: Heart,
    },
  ];

  const greeting = activeChild
    ? `¡Hola ${activeChild.nickname}! ¿Qué aventura quieres explorar hoy?`
    : '¡Hola! Soy Trina. ¿Qué aventura exploramos hoy?';

  return (
    <KidLayout>
      {/* Profile switcher if family has multiple children */}
      {profiles.length > 1 && (
        <div className="mb-4 flex items-center gap-2 overflow-x-auto pb-1">
          <span className="text-xs font-extrabold text-slate-500 uppercase tracking-wide shrink-0">Explorador:</span>
          {profiles.map((p) => {
            const isCurrent = p.id === activeChild?.id;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  chime('tap');
                  setActiveChildId(p.id);
                  speak(`¡Hola ${p.nickname}!`);
                }}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-2xl border-2 text-sm font-bold cursor-pointer transition shrink-0 ${
                  isCurrent ? 'border-[#FF7A2F] bg-orange-50 text-slate-900' : 'border-slate-200 bg-white text-slate-600'
                }`}
              >
                <WordIllustration illustrationKey={p.avatar_id} size={26} />
                <span>{p.nickname}</span>
                <span className="text-xs text-slate-400">({p.age_years}a)</span>
              </button>
            );
          })}
        </div>
      )}

      {/* Trina Greeting */}
      <section className="mb-6 bg-gradient-to-r from-[#FFF7EC] to-[#EFF7FF] rounded-[28px] border-2 border-[#EAE2D6] p-4 sm:p-6">
        <TrinaMascot mood="happy" message={greeting} size="md" />
        {activeChild && (
          <div className="mt-3 flex flex-wrap items-center gap-2 text-xs font-bold text-slate-600">
            <span className="bg-white px-3 py-1 rounded-full border border-slate-200">
              Nivel {activeChild.level} · {activeChild.age_years} años
            </span>
            <span className="bg-white px-3 py-1 rounded-full border border-slate-200 flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              Aprende a tu ritmo, sin prisas
            </span>
          </div>
        )}
      </section>

      {/* 4 Big Tactile Module Cards */}
      <section className="grid sm:grid-cols-2 gap-4 mb-6">
        {modules.map(({ to, title, subtitle, badge, bg, border, iconBg, Icon }) => (
          <Link
            key={to}
            to={to}
            onClick={() => chime('tap')}
            className={`${bg} border-2 border-b-[6px] ${border} rounded-[28px] p-5 sm:p-6 flex items-center gap-4 tactile-btn hover:brightness-[0.99] transition`}
          >
            <div className={`${iconBg} w-16 h-16 rounded-3xl text-white flex items-center justify-center shrink-0 shadow-sm`}>
              <Icon className="w-8 h-8" />
            </div>
            <div className="min-w-0">
              <span className="inline-block text-[11px] font-extrabold uppercase tracking-wider bg-white/80 text-slate-700 px-2.5 py-0.5 rounded-full mb-1">
                {badge}
              </span>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-800 leading-tight">{title}</h2>
              <p className="text-sm text-slate-600 font-semibold mt-0.5">{subtitle}</p>
            </div>
          </Link>
        ))}
      </section>

      {/* Quick Shortcuts */}
      <section className="grid sm:grid-cols-2 gap-4">
        <Link
          to="/kid/library"
          onClick={() => chime('tap')}
          className="bg-white border-2 border-slate-200 border-b-4 rounded-3xl p-4 flex items-center justify-between hover:bg-slate-50 tactile-btn"
        >
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 text-[#2596FF] flex items-center justify-center">
              <LayoutGrid className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-display font-bold text-lg text-slate-800">Biblioteca de actividades</h3>
              <p className="text-xs text-slate-500 font-semibold">Filtra por edad (1 a 5 años) y tema</p>
            </div>
          </div>
          <span className="text-sm font-extrabold text-[#2596FF]">Ver todas →</span>
        </Link>

        <Link
          to="/kid/rewards"
          onClick={() => chime('tap')}
          className="bg-white border-2 border-slate-200 border-b-4 rounded-3xl p-4 flex items-center justify-between hover:bg-slate-50 tactile-btn"
        >
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-500 flex items-center justify-center">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-display font-bold text-lg text-slate-800">Mis estrellas e insignias</h3>
              <p className="text-xs text-slate-500 font-semibold">Celebra cada descubrimiento sin presión</p>
            </div>
          </div>
          <span className="text-sm font-extrabold text-amber-600">Abrir →</span>
        </Link>
      </section>
    </KidLayout>
  );
};
