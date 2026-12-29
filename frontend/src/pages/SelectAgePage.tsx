import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Info } from 'lucide-react';
import { api } from '../api/client';
import { useApp } from '../context/AppContext';

const AGE_LEVELS = [
  {
    age: 1 as const,
    level: 1,
    title: '1 año · Nivel 1',
    subtitle: 'Primeros sonidos y gestos',
    color: 'border-pink-300 bg-pink-50',
    points: [
      'Reconocimiento de personas y objetos',
      'Sonidos, palabras sencillas y gestos',
      'Exploración visual acompañada',
      'Instrucciones muy breves',
    ],
  },
  {
    age: 2 as const,
    level: 1,
    title: '2 años · Nivel 1',
    subtitle: 'Exploración cotidiana',
    color: 'border-yellow-300 bg-yellow-50',
    points: [
      'Vocabulario básico del entorno',
      'Asociación de imágenes y objetos',
      'Gestos e instrucciones sencillas',
      'Primeras elecciones visuales',
    ],
  },
  {
    age: 3 as const,
    level: 1,
    title: '3 años · Nivel 1',
    subtitle: 'Primeros descubrimientos',
    color: 'border-orange-300 bg-orange-50',
    points: [
      'Reconocimiento visual de imágenes',
      'Vocabulario cotidiano en español',
      'Asociación de sonidos y objetos',
      'Instrucciones sencillas paso a paso',
    ],
  },
  {
    age: 4 as const,
    level: 2,
    title: '4 años · Nivel 2',
    subtitle: 'Más palabras y secuencias',
    color: 'border-blue-300 bg-blue-50',
    points: [
      'Identificación y descripción de escenas',
      'Comprensión de preguntas simples',
      'Construcción guiada de frases',
      'Clasificación y secuencias lógicas',
    ],
  },
  {
    age: 5 as const,
    level: 3,
    title: '5 años · Nivel 3',
    subtitle: 'Historias y razonamiento',
    color: 'border-emerald-300 bg-emerald-50',
    points: [
      'Narración guiada de pequeñas historias',
      'Comprensión de situaciones cotidianas',
      'Ampliación de vocabulario',
      'Razonamiento y secuencias más retadoras',
    ],
  },
];

export const SelectAgePage: React.FC = () => {
  const navigate = useNavigate();
  const { draftChild, refreshSession, setActiveChildId, speak, chime } = useApp();
  const [selectedAge, setSelectedAge] = useState<1 | 2 | 3 | 4 | 5>(4);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const handleSave = async () => {
    setBusy(true);
    setError('');
    chime('success');
    try {
      const nickname = draftChild.nickname.trim() || 'Peque';
      const created = await api.createProfile({
        nickname,
        age_years: selectedAge,
        avatar_id: draftChild.avatar_id,
        favorite_color: draftChild.favorite_color,
      });
      await refreshSession();
      setActiveChildId(created.id);
      speak(`¡Hola ${created.nickname}! Qué alegría jugar contigo.`);
      navigate('/kid');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'No se pudo crear el perfil.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FFFDF8] px-4 py-8 flex items-center justify-center">
      <div className="max-w-3xl w-full bg-white rounded-[32px] border-2 border-[#EFE6D8] p-6 sm:p-8 kid-card-shadow">
        <button
          type="button"
          onClick={() => navigate('/onboarding/profile')}
          className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-500 hover:text-slate-800 mb-4 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" /> Cambiar nombre o avatar
        </button>

        <div className="text-center mb-6">
          <span className="inline-block bg-blue-100 text-[#1570C9] font-extrabold text-xs px-3 py-1 rounded-full mb-2">
            Paso 2 de 2 · Adaptación Flexible
          </span>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-800">
            ¿Qué edad tiene {draftChild.nickname || 'tu peque'}?
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Adaptamos el punto de partida, pero siempre podrá explorar actividades de otros niveles libremente.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
          {AGE_LEVELS.map((item) => {
            const active = selectedAge === item.age;
            return (
              <button
                key={item.age}
                type="button"
                onClick={() => {
                  chime('tap');
                  setSelectedAge(item.age);
                }}
                className={`text-left rounded-3xl border-2 p-5 cursor-pointer transition flex flex-col justify-between ${
                  active
                    ? `${item.color} ring-2 ring-slate-800 shadow-md scale-[1.01]`
                    : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-display text-xl font-bold text-slate-800">{item.title}</span>
                    {active && <CheckCircle2 className="w-6 h-6 text-slate-800" />}
                  </div>
                  <p className="text-xs font-extrabold text-slate-500 uppercase tracking-wide mb-3">{item.subtitle}</p>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700 font-medium">
                    {item.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-1.5">
                        <span className="text-[#14B88A] font-bold">•</span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </button>
            );
          })}
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-3.5 flex items-start gap-2.5 text-xs text-slate-600 mb-6">
          <Info className="w-4 h-4 text-[#2596FF] shrink-0 mt-0.5" />
          <span>
            Cada niño aprende a su propio ritmo. Los niveles son guías flexibles de estimulación y no representan
            evaluaciones rígidas ni diagnósticos.
          </span>
        </div>

        {error && <p className="mb-4 text-sm font-bold text-rose-600 bg-rose-50 px-4 py-2 rounded-2xl">{error}</p>}

        <button
          type="button"
          onClick={handleSave}
          disabled={busy}
          className="w-full py-4 rounded-2xl bg-[#14B88A] hover:bg-[#0D8C68] border-b-4 border-[#096B4F] text-white font-display font-bold text-lg cursor-pointer tactile-btn disabled:opacity-60"
        >
          {busy ? 'Preparando aventura...' : '¡Comenzar a jugar con Trina!'}
        </button>
      </div>
    </div>
  );
};
