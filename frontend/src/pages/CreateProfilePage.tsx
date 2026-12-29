import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { WordIllustration } from '../components/WordIllustration';
import { useApp } from '../context/AppContext';

const AVATARS = [
  { id: 'trina-explorer', label: 'Exploradora Trina' },
  { id: 'star-bunny', label: 'Conejito Estrella' },
  { id: 'sunny-lion', label: 'León Soleado' },
  { id: 'sky-bird', label: 'Pajarito Azul' },
];

const COLORS = ['#FF7A2F', '#2596FF', '#14B88A', '#EC4899', '#8B5CF6'];

export const CreateProfilePage: React.FC = () => {
  const navigate = useNavigate();
  const { draftChild, setDraftChild, chime } = useApp();

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draftChild.nickname.trim()) return;
    chime('tap');
    navigate('/onboarding/age');
  };

  return (
    <div className="min-h-screen bg-[#FFFDF8] px-4 py-8 flex items-center justify-center">
      <div className="max-w-xl w-full bg-white rounded-[32px] border-2 border-[#EFE6D8] p-6 sm:p-8 kid-card-shadow">
        <div className="text-center mb-6">
          <span className="inline-block bg-orange-100 text-[#D95B16] font-extrabold text-xs px-3 py-1 rounded-full mb-2">
            Paso 1 de 2 · Perfil Infantil
          </span>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-800">
            ¿Quién va a explorar con Trina?
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Solo usamos un nombre o apodo para saludar con cariño. Sin datos personales innecesarios.
          </p>
        </div>

        <form onSubmit={handleNext} className="space-y-6">
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">Nombre o apodo del niño o niña</label>
            <input
              type="text"
              required
              maxLength={40}
              value={draftChild.nickname}
              onChange={(e) => setDraftChild((prev) => ({ ...prev, nickname: e.target.value }))}
              placeholder="Ej. Sofía, Mateo..."
              className="w-full px-4 py-3.5 rounded-2xl border-2 border-slate-200 focus:border-[#FF7A2F] outline-none text-lg font-bold"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">Elige su compañero favorito</label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {AVATARS.map((av) => {
                const selected = draftChild.avatar_id === av.id;
                return (
                  <button
                    key={av.id}
                    type="button"
                    onClick={() => {
                      chime('tap');
                      setDraftChild((prev) => ({ ...prev, avatar_id: av.id }));
                    }}
                    className={`p-3 rounded-2xl border-2 flex flex-col items-center gap-1.5 cursor-pointer transition ${
                      selected
                        ? 'border-[#FF7A2F] bg-orange-50 shadow-sm scale-[1.02]'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <WordIllustration illustrationKey={av.id} size={56} />
                    <span className="text-xs font-bold text-slate-700 text-center">{av.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">Color favorito</label>
            <div className="flex gap-3">
              {COLORS.map((hex) => (
                <button
                  key={hex}
                  type="button"
                  onClick={() => {
                    chime('tap');
                    setDraftChild((prev) => ({ ...prev, favorite_color: hex }));
                  }}
                  style={{ backgroundColor: hex }}
                  className={`w-10 h-10 rounded-full cursor-pointer transition ${
                    draftChild.favorite_color === hex ? 'ring-4 ring-offset-2 ring-slate-800 scale-110' : ''
                  }`}
                  aria-label={`Color ${hex}`}
                />
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-500 bg-slate-50 p-3 rounded-2xl">
            <ShieldCheck className="w-4 h-4 text-[#14B88A] shrink-0" />
            <span>No recopilamos ubicación, fotos ni grabaciones de voz.</span>
          </div>

          <button
            type="submit"
            disabled={!draftChild.nickname.trim()}
            className="w-full py-4 rounded-2xl bg-[#FF7A2F] hover:bg-[#D95B16] border-b-4 border-[#B84509] disabled:opacity-50 text-white font-display font-bold text-lg flex items-center justify-center gap-2 cursor-pointer tactile-btn"
          >
            <span>Elegir edad</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </form>
      </div>
    </div>
  );
};
