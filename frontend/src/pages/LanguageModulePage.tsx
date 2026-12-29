import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CheckCircle2, Lock, RotateCcw, Sparkles, Volume2 } from 'lucide-react';
import { api, LanguageActivity, LanguageOption } from '../api/client';
import { KidLayout } from '../components/AppShell';
import { TrinaMascot, TrinaMood } from '../components/TrinaMascot';
import { WordIllustration } from '../components/WordIllustration';
import { useApp } from '../context/AppContext';

export const LanguageModulePage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialId = searchParams.get('activity');
  const { activeChild, speak, chime, updateActiveChildStars } = useApp();

  const [categories, setCategories] = useState<{ id: string; name: string }[]>([]);
  const [activities, setActivities] = useState<LanguageActivity[]>([]);
  const [selectedType, setSelectedType] = useState<string>('');
  const [activeActivity, setActiveActivity] = useState<LanguageActivity | null>(null);
  const [completedIds, setCompletedIds] = useState<Set<string>>(new Set());
  const [builtWords, setBuiltWords] = useState<string[]>([]);
  const [titoMood, setTitoMood] = useState<TrinaMood>('happy');
  const [titoMsg, setTitoMsg] = useState('Elige un ejercicio para conversar y jugar con las palabras.');
  const [solved, setSolved] = useState(false);

  useEffect(() => {
    api.getLanguageActivities().then((res) => {
      setCategories(res.categories);
      setActivities(res.activities);
      if (initialId) {
        const found = res.activities.find((a) => a.id === initialId);
        if (found && !found.locked) {
          openActivity(found);
        }
      }
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const filtered = useMemo(
    () => (selectedType ? activities.filter((a) => a.type === selectedType) : activities),
    [activities, selectedType]
  );

  const openActivity = (act: LanguageActivity) => {
    if (act.locked) {
      chime('retry');
      setTitoMood('curious');
      setTitoMsg('Esta actividad está disponible en Pequeños Plus o Familiar.');
      return;
    }
    chime('tap');
    setActiveActivity(act);
    setBuiltWords([]);
    setSolved(false);
    setTitoMood('curious');
    setTitoMsg(act.instruction);
    speak(`${act.instruction} ${act.prompt_text}`);
  };

  const markSuccess = async (act: LanguageActivity) => {
    chime('success');
    setSolved(true);
    setTitoMood('cheering');
    setTitoMsg(`${act.feedback_success} ¡Ganaste 2 estrellas!`);
    speak(act.feedback_success);
    setCompletedIds((prev) => new Set(prev).add(act.id));

    if (activeChild) {
      try {
        const res = await api.logActivityCompletion({
          child_id: activeChild.id,
          module: 'language',
          activity_id: act.id,
          activity_title: act.title,
          category: act.type,
          level: act.level,
          stars_earned: 2,
          duration_seconds: 45,
        });
        updateActiveChildStars(res.stars_count);
      } catch {
        // ignore network hiccup
      }
    }
  };

  const handleOptionPick = (opt: LanguageOption) => {
    if (!activeActivity || solved) return;
    if (opt.id === activeActivity.expected) {
      markSuccess(activeActivity);
    } else {
      chime('retry');
      setTitoMood('encouraging');
      setTitoMsg(activeActivity.feedback_retry);
      speak(activeActivity.feedback_retry);
    }
  };

  const handleTileTap = (word: string) => {
    if (!activeActivity || solved) return;
    chime('tap');
    speak(word);
    const next = [...builtWords, word];
    setBuiltWords(next);

    if (activeActivity.expected_sequence && next.length === activeActivity.expected_sequence.length) {
      const isMatch = next.every((w, i) => w === activeActivity.expected_sequence![i]);
      if (isMatch) {
        markSuccess(activeActivity);
      } else {
        chime('retry');
        setTitoMood('encouraging');
        setTitoMsg(activeActivity.feedback_retry);
        speak(activeActivity.feedback_retry);
      }
    }
  };

  const goNextActivity = () => {
    if (!activeActivity) return;
    const idx = activities.findIndex((a) => a.id === activeActivity.id);
    const next = activities.slice(idx + 1).find((a) => !a.locked);
    if (next) {
      openActivity(next);
    } else {
      setActiveActivity(null);
      setTitoMood('cheering');
      setTitoMsg('¡Completaste estas actividades! Elige otro reto cuando quieras.');
    }
  };

  return (
    <KidLayout title="Hablo y me expreso" backTo="/kid">
      <div className="mb-4">
        <TrinaMascot size="sm" mood={titoMood} message={titoMsg} />
      </div>

      {activeActivity ? (
        <div className="bg-white rounded-[32px] border-2 border-blue-200 p-5 sm:p-8 kid-card-shadow animate-soft-pop">
          <div className="flex items-center justify-between gap-2 mb-4">
            <span className="text-xs font-extrabold uppercase tracking-wider bg-blue-50 text-[#2596FF] px-3 py-1 rounded-full">
              {categories.find((c) => c.id === activeActivity.type)?.name || activeActivity.type} · Nivel{' '}
              {activeActivity.level}
            </span>
            <button
              type="button"
              onClick={() => setActiveActivity(null)}
              className="text-sm font-bold text-slate-500 hover:text-slate-800 cursor-pointer"
            >
              Ver lista (30)
            </button>
          </div>

          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-800 mb-2">{activeActivity.title}</h2>
          <p className="text-lg sm:text-xl font-bold text-[#1E293B] bg-[#F4F9FF] rounded-2xl p-4 border border-blue-100 mb-5 flex items-center justify-between gap-3">
            <span>{activeActivity.prompt_text}</span>
            <button
              type="button"
              onClick={() => speak(activeActivity.prompt_text)}
              className="shrink-0 w-10 h-10 rounded-xl bg-white border border-blue-200 text-[#2596FF] flex items-center justify-center cursor-pointer"
              aria-label="Repetir instrucción"
            >
              <Volume2 className="w-5 h-5" />
            </button>
          </p>

          {/* Optional visual target (for nombrar_objeto / construir_frase) */}
          {activeActivity.target_illustration && (
            <div className="flex flex-col items-center mb-5">
              <div className="bg-[#FFF9F0] border-2 border-orange-100 rounded-3xl p-4">
                <WordIllustration illustrationKey={activeActivity.target_illustration} size={104} />
              </div>
              {activeActivity.type === 'nombrar_objeto' && (
                <p className="text-xs font-bold text-slate-500 mt-2">
                  Si deseas, dilo en voz alta con Trina (no necesitas grabar tu voz).
                </p>
              )}
            </div>
          )}

          {/* Scene strip (describir_situacion) */}
          {activeActivity.scene_illustrations && (
            <div className="flex justify-center gap-4 flex-wrap bg-slate-50 rounded-3xl p-4 mb-5">
              {activeActivity.scene_illustrations.map((key) => (
                <div key={key} className="bg-white rounded-2xl p-2 border border-slate-200">
                  <WordIllustration illustrationKey={key} size={76} />
                </div>
              ))}
            </div>
          )}

          {/* Story steps (narrar_historia) */}
          {activeActivity.story_steps && (
            <div className="grid sm:grid-cols-2 gap-3 mb-5">
              {activeActivity.story_steps.map((st, idx) => (
                <div key={idx} className="bg-amber-50 border border-amber-200 rounded-2xl p-3 flex items-center gap-3">
                  <WordIllustration illustrationKey={st.illustration_key} size={56} />
                  <p className="text-sm font-bold text-slate-700">{st.text}</p>
                </div>
              ))}
            </div>
          )}

          {/* Word-tile Sentence Builder (construir_frase) */}
          {activeActivity.type === 'construir_frase' && activeActivity.word_tiles && (
            <div className="space-y-4">
              <div className="min-h-16 rounded-2xl border-2 border-dashed border-blue-300 bg-blue-50/50 p-3 flex flex-wrap items-center gap-2 justify-center">
                {builtWords.length === 0 ? (
                  <span className="text-sm font-bold text-slate-400">Toca las palabras abajo en orden...</span>
                ) : (
                  builtWords.map((w, i) => (
                    <span
                      key={`${w}-${i}`}
                      className="px-4 py-2 rounded-2xl bg-[#2596FF] text-white font-display font-bold text-lg shadow-sm"
                    >
                      {w}
                    </span>
                  ))
                )}
              </div>

              <div className="flex flex-wrap justify-center gap-3">
                {activeActivity.word_tiles.map((tile, idx) => {
                  const usedCount = builtWords.filter((w) => w === tile).length;
                  const availCount = activeActivity.word_tiles!.filter((w) => w === tile).length;
                  const disabled = solved || usedCount >= availCount;
                  return (
                    <button
                      key={`${tile}-${idx}`}
                      type="button"
                      disabled={disabled}
                      onClick={() => handleTileTap(tile)}
                      className="px-5 py-3 rounded-2xl bg-white border-2 border-slate-200 border-b-4 font-display font-bold text-lg text-slate-800 hover:border-[#FF7A2F] disabled:opacity-40 tactile-btn cursor-pointer"
                    >
                      {tile}
                    </button>
                  );
                })}
                {!solved && builtWords.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setBuiltWords([])}
                    className="px-4 py-3 rounded-2xl bg-slate-100 text-slate-600 font-bold text-sm flex items-center gap-1.5 cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" /> Reiniciar
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Multiple choice image/text options */}
          {activeActivity.options && (
            <div className="grid sm:grid-cols-3 gap-4">
              {activeActivity.options.map((opt) => {
                const isAnswer = solved && opt.id === activeActivity.expected;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={solved}
                    onClick={() => handleOptionPick(opt)}
                    className={`rounded-3xl border-2 border-b-4 p-4 flex flex-col items-center gap-3 text-center tactile-btn cursor-pointer transition ${
                      isAnswer
                        ? 'bg-emerald-50 border-emerald-400 ring-2 ring-emerald-300'
                        : 'bg-[#FFFDF8] border-slate-200 hover:border-[#2596FF]'
                    }`}
                  >
                    <WordIllustration illustrationKey={opt.illustration_key} size={84} />
                    <span className="font-display font-bold text-base sm:text-lg text-slate-800">{opt.label}</span>
                  </button>
                );
              })}
            </div>
          )}

          {solved && (
            <div className="mt-6 pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 animate-soft-pop">
              <div className="flex items-center gap-2 text-emerald-700 font-extrabold">
                <Sparkles className="w-5 h-5" />
                <span>{activeActivity.feedback_success}</span>
              </div>
              <button
                type="button"
                onClick={goNextActivity}
                className="px-6 py-3 rounded-2xl bg-[#14B88A] hover:bg-[#0D8C68] text-white font-display font-bold cursor-pointer tactile-btn"
              >
                Siguiente actividad →
              </button>
            </div>
          )}
        </div>
      ) : (
        <>
          <div className="flex gap-2 overflow-x-auto pb-2 mb-4">
            <button
              type="button"
              onClick={() => setSelectedType('')}
              className={`px-3.5 py-2 rounded-2xl text-xs sm:text-sm font-bold whitespace-nowrap cursor-pointer ${
                selectedType === '' ? 'bg-[#2596FF] text-white' : 'bg-white border border-slate-200 text-slate-700'
              }`}
            >
              Todas ({activities.length})
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedType(cat.id)}
                className={`px-3.5 py-2 rounded-2xl text-xs sm:text-sm font-bold whitespace-nowrap cursor-pointer ${
                  selectedType === cat.id
                    ? 'bg-[#2596FF] text-white'
                    : 'bg-white border border-slate-200 text-slate-700'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {filtered.map((act) => {
              const done = completedIds.has(act.id);
              return (
                <button
                  key={act.id}
                  type="button"
                  onClick={() => openActivity(act)}
                  className={`text-left rounded-3xl border-2 border-b-4 p-4 tactile-btn cursor-pointer flex flex-col justify-between ${
                    act.locked
                      ? 'bg-slate-100 border-slate-200 opacity-75'
                      : 'bg-white border-slate-200 hover:border-[#2596FF]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-[11px] font-extrabold bg-blue-50 text-[#2596FF] px-2.5 py-0.5 rounded-full">
                        {categories.find((c) => c.id === act.type)?.name || act.type}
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
                    <p className="text-xs text-slate-500 font-semibold mt-1 line-clamp-2">{act.instruction}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </>
      )}
    </KidLayout>
  );
};
