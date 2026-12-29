import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BookOpen, Heart, MessageCircle, Puzzle, ShieldCheck, Sparkles, Volume2 } from 'lucide-react';
import { TrinaMascot } from '../components/TrinaMascot';
import { useApp } from '../context/AppContext';

export const WelcomePage: React.FC = () => {
  const navigate = useNavigate();
  const { parent, profiles, loginDemo, speak, chime } = useApp();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const handleDemo = async () => {
    setBusy(true);
    setError('');
    chime('tap');
    try {
      const list = await loginDemo();
      speak('¡Hola! Soy Trina. Bienvenidos a Trinalize Pequeños. Vamos a aprender jugando.');
      if (list.length > 0) {
        navigate('/kid');
      } else {
        navigate('/onboarding/profile');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'No se pudo iniciar la demostración.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FFF9F0] via-[#FFFDF8] to-[#EEF7FF] px-4 py-6 sm:py-10">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <header className="flex flex-wrap items-center justify-between gap-3 mb-8">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-[#FF7A2F] text-white font-display font-bold text-2xl flex items-center justify-center shadow-md">
              ∆
            </div>
            <div>
              <span className="font-display text-2xl font-bold text-slate-800 block leading-none">
                Trin∆lize Pequeños
              </span>
              <span className="text-xs font-bold text-slate-500">Por Trin∆lize SRL · República Dominicana</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {parent ? (
              <button
                type="button"
                onClick={() => navigate(profiles.length > 0 ? '/kid' : '/onboarding/profile')}
                className="px-5 py-2.5 rounded-2xl bg-[#14B88A] hover:bg-[#0D8C68] text-white font-bold shadow-sm cursor-pointer tactile-btn"
              >
                Continuar como {parent.full_name.split(' ')[0]}
              </button>
            ) : (
              <button
                type="button"
                onClick={() => navigate('/auth')}
                className="px-5 py-2.5 rounded-2xl bg-white border-2 border-slate-200 hover:border-[#2596FF] text-slate-700 font-bold cursor-pointer tactile-btn"
              >
                Acceso Padres
              </button>
            )}
          </div>
        </header>

        {/* Hero */}
        <section className="bg-white rounded-[32px] border-2 border-[#EFE6D8] p-6 sm:p-10 kid-card-shadow mb-8">
          <div className="grid md:grid-cols-[1.2fr_0.9fr] gap-8 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-orange-50 border border-orange-200 text-[#D95B16] px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-extrabold mb-4">
                <Sparkles className="w-4 h-4" />
                <span>Estimulación temprana para niños de 1 a 5 años</span>
              </div>

              <h1 className="font-display text-3xl sm:text-5xl font-bold text-slate-800 leading-tight mb-4">
                Aprender, hablar y descubrir <span className="text-[#FF7A2F]">jugando</span>
              </h1>

              <p className="text-slate-600 text-base sm:text-lg leading-relaxed mb-6">
                Acompaña a <strong>Trina, la pequeña exploradora</strong>, en actividades diseñadas para estimular el
                lenguaje, el vocabulario en español, la lógica y las emociones en un entorno seguro, alegre y sin
                publicidad.
              </p>

              {error && <p className="mb-4 text-sm font-bold text-rose-600 bg-rose-50 px-4 py-2 rounded-2xl">{error}</p>}

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={handleDemo}
                  disabled={busy}
                  className="px-6 py-4 rounded-2xl bg-[#FF7A2F] hover:bg-[#D95B16] border-b-4 border-[#B84509] text-white font-display font-bold text-lg shadow-md tactile-btn cursor-pointer disabled:opacity-60"
                >
                  {busy ? 'Abriendo experiencia...' : 'Explorar Demo Interactiva'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    chime('tap');
                    navigate('/auth?mode=register');
                  }}
                  className="px-6 py-4 rounded-2xl bg-[#2596FF] hover:bg-[#1570C9] border-b-4 border-[#0E5499] text-white font-display font-bold text-lg shadow-md tactile-btn cursor-pointer"
                >
                  Crear Cuenta Familiar
                </button>
              </div>
            </div>

            <div className="bg-gradient-to-br from-[#FFF4E6] to-[#EBF6FF] rounded-3xl p-6 border-2 border-[#E6EEF8] flex flex-col items-center text-center">
              <TrinaMascot
                size="lg"
                mood="cheering"
                showSpeakButton={false}
                className="flex-col items-center"
              />
              <div className="mt-4 bg-white rounded-2xl px-4 py-3 border border-slate-200 shadow-sm">
                <p className="font-bold text-slate-800 text-sm sm:text-base">
                  “¡Hola! Soy Trina. Te acompañaré paso a paso sin prisas ni regaños.”
                </p>
                <button
                  type="button"
                  onClick={() => {
                    chime('tap');
                    speak('¡Hola! Soy Trina. Te acompañaré paso a paso sin prisas ni regaños.');
                  }}
                  className="mt-2 inline-flex items-center gap-1.5 text-xs font-extrabold text-[#2596FF] hover:underline cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" /> Escuchar saludo de Trina
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 4 Learning Areas */}
        <section className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            {
              title: 'Mi primer vocabulario',
              desc: '100 palabras ilustradas y narradas en 9 categorías cotidianas.',
              color: 'bg-orange-50 border-orange-200 text-orange-700',
              Icon: BookOpen,
            },
            {
              title: 'Hablo y me expreso',
              desc: '30 actividades guiadas de lenguaje y frases sin grabación obligatoria.',
              color: 'bg-blue-50 border-blue-200 text-blue-700',
              Icon: MessageCircle,
            },
            {
              title: 'Pienso y descubro',
              desc: '14 juegos de memoria, asociación, clasificación, secuencias y rompecabezas.',
              color: 'bg-emerald-50 border-emerald-200 text-emerald-700',
              Icon: Puzzle,
            },
            {
              title: 'Mis emociones',
              desc: 'Alegría, tristeza, enojo, miedo, sorpresa, necesidades y empatía.',
              color: 'bg-violet-50 border-violet-200 text-violet-700',
              Icon: Heart,
            },
          ].map(({ title, desc, color, Icon }) => (
            <div key={title} className={`rounded-3xl border-2 p-5 ${color}`}>
              <Icon className="w-8 h-8 mb-3" />
              <h2 className="font-display font-bold text-lg text-slate-800 mb-1">{title}</h2>
              <p className="text-sm text-slate-600 font-medium">{desc}</p>
            </div>
          ))}
        </section>

        {/* Safety & Ethical Disclaimer */}
        <footer className="bg-white/90 rounded-3xl border-2 border-slate-200 p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <ShieldCheck className="w-7 h-7 text-[#14B88A] shrink-0 mt-0.5" />
            <div className="text-xs sm:text-sm text-slate-600">
              <strong className="text-slate-800">Privacidad infantil y enfoque ético:</strong> Sin publicidad, sin
              chats, sin geolocalización y sin almacenamiento de voz. Herramienta de estimulación educativa; no
              constituye diagnóstico ni sustituye a especialistas.
            </div>
          </div>
          <div className="flex items-center gap-3 text-xs font-bold text-slate-400 shrink-0">
            <Link to="/privacy" className="hover:text-[#2596FF] hover:underline">
              Privacidad
            </Link>
            <span>Trin∆lize SRL © 2026</span>
          </div>
        </footer>
      </div>
    </div>
  );
};
