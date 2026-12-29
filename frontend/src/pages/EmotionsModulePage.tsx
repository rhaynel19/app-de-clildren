import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CheckCircle2, Lock, Sparkles, Wind } from 'lucide-react';
import { api, EmotionActivity, EmotionCard } from '../api/client';
import { KidLayout } from '../components/AppShell';
import { TrinaMascot, TrinaMood } from '../components/TrinaMascot';
import { WordIllustration } from '../components/WordIllustration';
import { useApp } from '../context/AppContext';

export const EmotionsModulePage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialActivity = searchParams.get('activity');
  const { activeChild, speak, chime, updateActiveChildStars } = useApp();

  const [emotions, setEmotions] = useState<EmotionCard[]>([]);
  const [activities, setActivities] = useState<EmotionActivity[]>([]);
  const [selectedEmotion, setSelectedEmotion] = useState<EmotionCard | null>(null);
  const [activeActivity, setActiveActivity] = useState<EmotionActivity | null>(null);
  const [showBreathing, setShowBreathing] = useState(false);
  const [solved, setSolved] = useState(false);
  const [completedIds, setCompletedIds] = useState<Set<string>>(new Set());
  const [titoMood, setTitoMood] = useState<TrinaMood>('calm');
  const [titoMsg, setTitoMsg] = useState('Todas las emociones son válidas. ¡Vamos a conocerlas!');

  useEffect(() => {
    api.getEmotions().then((res) => {
      setEmotions(res.emotions);
      setActivities(res.activities);
      if (initialActivity) {
        const found = res.activities.find((a) => a.id === initialActivity);
        if (found && !found.locked) openActivity(found);
      }
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleEmotionCard = (card: EmotionCard) => {
    chime('tap');
    setSelectedEmotion(card);
    setActiveActivity(null);
    setTitoMood('calm');
    setTitoMsg(`${card.emotion}: ${card.tito_tip}`);
    speak(`${card.emotion}. ${card.description} ${card.tito_tip}`);
  };

  const openActivity = (act: EmotionActivity) => {
    if (act.locked) {
      chime('retry');
      setTitoMood('curious');
      setTitoMsg('Esta situación emocional está disponible en Pequeños Plus o Familiar.');
      return;
    }
    chime('tap');
    setActiveActivity(act);
    setSelectedEmotion(null);
    setSolved(false);
    setTitoMood('curious');
    setTitoMsg(act.scenario);
    speak(act.scenario);
  };

  const handleOption = async (optId: string) => {
    if (!activeActivity || solved) return;
    if (optId === activeActivity.expected) {
      chime('success');
      setSolved(true);
      setTitoMood('cheering');
      setTitoMsg(`${activeActivity.feedback_success} ¡Ganaste 2 estrellas!`);
      speak(activeActivity.feedback_success);
      setCompletedIds((prev) => new Set(prev).add(activeActivity.id));

      if (activeChild) {
        try {
          const res = await api.logActivityCompletion({
            child_id: activeChild.id,
            module: 'emotions',
            activity_id: activeActivity.id,
            activity_title: activeActivity.title,
            category: activeActivity.kind,
            level: activeActivity.level,
            stars_earned: 2,
            duration_seconds: 50,
          });
          updateActiveChildStars(res.stars_count);
        } catch {
          // ignore
        }
      }
    } else {
      chime('retry');
      setTitoMood('encouraging');
      setTitoMsg(activeActivity.feedback_retry);
      speak(activeActivity.feedback_retry);
    }
  };

  return (
    <KidLayout title="Mis emociones" backTo="/kid">
      <div className="mb-4">
        <TrinaMascot size="sm" mood={titoMood} message={titoMsg} />
      </div>

      {/* 5 Core Emotions */}
      <section className="mb-6">
        <div className="flex items-center justify-between gap-3 mb-3">
          <h2 className="font-display text-xl font-bold text-slate-800">Conozco lo que siento</h2>
          <button
            type="button"
            onClick={() => {
              chime('tap');
              setShowBreathing((prev) => !prev);
              speak('Inhala suave como oliendo una flor... y exhala lento como soplando una vela.');
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-teal-50 border-2 border-teal-200 text-teal-800 font-bold text-xs sm:text-sm cursor-pointer tactile-btn"
          >
            <Wind className="w-4 h-4" />
            <span>{showBreathing ? 'Ocultar calma' : 'Respirar con Trina'}</span>
          </button>
        </div>

        {showBreathing && (
          <div className="mb-5 bg-gradient-to-r from-teal-50 to-sky-50 border-2 border-teal-200 rounded-[28px] p-6 text-center animate-soft-pop">
            <div className="w-28 h-28 mx-auto rounded-full bg-teal-300/60 border-4 border-teal-500 flex items-center justify-center animate-breathe mb-3">
              <span className="font-display font-bold text-teal-900">Respira</span>
            </div>
            <p className="font-bold text-slate-700 text-sm sm:text-base">
              Inhala profundo por la nariz como oliendo una flor... y exhala suave por la boca.
            </p>
          </div>
        )}

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {emotions.map((card) => (
            <button
              key={card.id}
              type="button"
              onClick={() => handleEmotionCard(card)}
              style={{ backgroundColor: card.bg }}
              className={`rounded-3xl border-2 border-b-4 p-4 flex flex-col items-center gap-2 tactile-btn cursor-pointer ${
                selectedEmotion?.id === card.id ? 'border-slate-800 shadow-md' : 'border-slate-200'
              }`}
            >
              <WordIllustration illustrationKey={card.id} size={74} />
              <span className="font-display font-bold text-base text-slate-800">{card.emotion}</span>
            </button>
          ))}
        </div>

        {selectedEmotion && (
          <div className="mt-4 bg-white rounded-3xl border-2 border-violet-200 p-5 animate-soft-pop">
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <WordIllustration illustrationKey={selectedEmotion.id} size={88} />
              <div>
                <h3 className="font-display text-2xl font-bold text-slate-800">{selectedEmotion.emotion}</h3>
                <p className="text-slate-700 font-semibold mt-1">{selectedEmotion.description}</p>
                <p className="text-sm text-slate-500 mt-1">
                  <strong>En mi cuerpo:</strong> {selectedEmotion.body_clue}
                </p>
                <p className="text-sm text-violet-700 font-bold mt-2">
                  Consejo de Trina: {selectedEmotion.tito_tip}
                </p>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Active Situation or List */}
      <section>
        <h2 className="font-display text-xl font-bold text-slate-800 mb-3">Empatía, necesidades y convivencia</h2>

        {activeActivity ? (
          <div className="bg-white rounded-[32px] border-2 border-violet-200 p-6 kid-card-shadow animate-soft-pop">
            <div className="flex justify-between items-center mb-3">
              <span className="text-xs font-extrabold uppercase bg-violet-50 text-violet-700 px-3 py-1 rounded-full">
                Nivel {activeActivity.level}
              </span>
              <button
                type="button"
                onClick={() => setActiveActivity(null)}
                className="text-sm font-bold text-slate-500 hover:text-slate-800 cursor-pointer"
              >
                Ver todas
              </button>
            </div>
            <h3 className="font-display text-2xl font-bold text-slate-800 mb-2">{activeActivity.title}</h3>
            <p className="text-lg font-bold text-slate-700 bg-violet-50/70 rounded-2xl p-4 mb-5">
              {activeActivity.scenario}
            </p>

            <div className="grid gap-3">
              {activeActivity.options.map((opt) => {
                const isWinner = solved && opt.id === activeActivity.expected;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={solved}
                    onClick={() => handleOption(opt.id)}
                    className={`text-left rounded-2xl border-2 border-b-4 p-4 font-bold text-base tactile-btn cursor-pointer ${
                      isWinner
                        ? 'bg-emerald-50 border-emerald-400 text-emerald-900'
                        : 'bg-white border-slate-200 hover:border-violet-400 text-slate-800'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            {solved && (
              <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
                <span className="flex items-center gap-2 text-emerald-700 font-extrabold">
                  <Sparkles className="w-5 h-5" />
                  {activeActivity.feedback_success}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveActivity(null)}
                  className="px-5 py-2.5 rounded-2xl bg-[#8B5CF6] text-white font-bold cursor-pointer"
                >
                  Seguir explorando
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 gap-3.5">
            {activities.map((act) => {
              const done = completedIds.has(act.id);
              return (
                <button
                  key={act.id}
                  type="button"
                  onClick={() => openActivity(act)}
                  className={`text-left rounded-3xl border-2 border-b-4 p-4 tactile-btn cursor-pointer ${
                    act.locked
                      ? 'bg-slate-100 border-slate-200 opacity-75'
                      : 'bg-white border-slate-200 hover:border-violet-400'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[11px] font-extrabold uppercase bg-violet-50 text-violet-700 px-2.5 py-0.5 rounded-full">
                      {act.kind === 'identify' ? 'Identificar' : act.kind === 'needs' ? 'Necesidades' : 'Empatía'}
                    </span>
                    {act.locked ? (
                      <Lock className="w-4 h-4 text-amber-600" />
                    ) : done ? (
                      <CheckCircle2 className="w-5 h-5 text-[#14B88A]" />
                    ) : (
                      <span className="text-xs font-bold text-slate-400">Nivel {act.level}</span>
                    )}
                  </div>
                  <h3 className="font-display font-bold text-lg text-slate-800">{act.title}</h3>
                  <p className="text-xs text-slate-500 font-semibold mt-1 line-clamp-2">{act.scenario}</p>
                </button>
              );
            })}
          </div>
        )}
      </section>
    </KidLayout>
  );
};
