import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CheckCircle2, Lock, Sparkles, Volume2 } from 'lucide-react';
import { api, VocabularyCategory, VocabularyWord } from '../api/client';
import { KidLayout } from '../components/AppShell';
import { TrinaMascot, TrinaMood } from '../components/TrinaMascot';
import { WordIllustration } from '../components/WordIllustration';
import { useApp } from '../context/AppContext';

export const VocabularyModulePage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'animales';
  const { activeChild, speak, chime, updateActiveChildStars } = useApp();

  const [categories, setCategories] = useState<VocabularyCategory[]>([]);
  const [words, setWords] = useState<VocabularyWord[]>([]);
  const [selectedCat, setSelectedCat] = useState<string>(initialCategory);
  const [selectedWord, setSelectedWord] = useState<VocabularyWord | null>(null);
  const [practicedIds, setPracticedIds] = useState<Set<string>>(new Set());
  const [mode, setMode] = useState<'explore' | 'quiz'>('explore');
  const [quizTarget, setQuizTarget] = useState<VocabularyWord | null>(null);
  const [quizOptions, setQuizOptions] = useState<VocabularyWord[]>([]);
  const [titoMood, setTitoMood] = useState<TrinaMood>('happy');
  const [titoMessage, setTitoMessage] = useState('¡Toca cualquier tarjeta para escuchar y aprender su nombre!');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getVocabulary().then((res) => {
      setCategories(res.categories);
      setWords(res.words);
      setLoading(false);
    });
  }, []);

  const catWords = useMemo(() => words.filter((w) => w.category === selectedCat), [words, selectedCat]);
  const unlockedCatWords = useMemo(() => catWords.filter((w) => !w.locked), [catWords]);

  const handleTapWord = async (word: VocabularyWord) => {
    if (word.locked) {
      chime('retry');
      setTitoMood('curious');
      setTitoMessage(`"${word.word}" forma parte de Pequeños Plus. Un adulto puede activarlo en Planes.`);
      return;
    }

    chime('tap');
    setSelectedWord(word);
    setTitoMood('happy');
    setTitoMessage(`${word.word}. ${word.phrase}`);
    speak(`${word.word}. ${word.phrase}`);

    if (activeChild) {
      try {
        const res = await api.logWordPractice({
          child_id: activeChild.id,
          word_id: word.id,
          word_text: word.word,
          category: word.category,
        });
        updateActiveChildStars(res.stars_count);
        setPracticedIds((prev) => new Set(prev).add(word.id));
      } catch {
        // Non-blocking
      }
    }
  };

  const startQuizRound = () => {
    const pool = unlockedCatWords.length >= 3 ? unlockedCatWords : words.filter((w) => !w.locked);
    if (pool.length < 3) return;
    const shuffled = [...pool].sort(() => Math.random() - 0.5);
    const chosen = shuffled.slice(0, 3);
    const target = chosen[Math.floor(Math.random() * chosen.length)];
    setQuizOptions(chosen);
    setQuizTarget(target);
    setMode('quiz');
    setTitoMood('curious');
    const prompt = `¿Dónde está: ${target.word}?`;
    setTitoMessage(prompt);
    speak(prompt);
  };

  const handleQuizAnswer = async (opt: VocabularyWord) => {
    if (!quizTarget) return;
    if (opt.id === quizTarget.id) {
      chime('success');
      setTitoMood('cheering');
      const msg = `¡Muy bien! Encontraste: ${quizTarget.word}. ¡Ganaste 2 estrellas!`;
      setTitoMessage(msg);
      speak(msg);
      if (activeChild) {
        const res = await api.logActivityCompletion({
          child_id: activeChild.id,
          module: 'vocabulary',
          activity_id: `vocab-quiz-${quizTarget.id}`,
          activity_title: `Asociación visual: ${quizTarget.word}`,
          category: quizTarget.category,
          level: quizTarget.level,
          stars_earned: 2,
          duration_seconds: 30,
        });
        updateActiveChildStars(res.stars_count);
      }
      setTimeout(() => {
        startQuizRound();
      }, 1500);
    } else {
      chime('retry');
      setTitoMood('encouraging');
      const retry = `Ese es ${opt.word}. ¡Intentemos otra vez! Buscamos: ${quizTarget.word}.`;
      setTitoMessage(retry);
      speak(retry);
    }
  };

  return (
    <KidLayout title="Mi primer vocabulario" backTo="/kid">
      <div className="mb-4">
        <TrinaMascot size="sm" mood={titoMood} message={titoMessage} />
      </div>

      {/* Category Pills */}
      <div className="flex gap-2 overflow-x-auto pb-2 mb-4">
        {categories.map((cat) => {
          const active = cat.id === selectedCat;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => {
                chime('tap');
                setSelectedCat(cat.id);
                setSelectedWord(null);
                setMode('explore');
                setTitoMood('happy');
                setTitoMessage(`Exploremos palabras de ${cat.name}.`);
                speak(cat.name);
              }}
              style={active ? { backgroundColor: cat.color, borderColor: cat.color } : undefined}
              className={`px-4 py-2.5 rounded-2xl border-2 font-bold text-sm whitespace-nowrap cursor-pointer tactile-btn transition ${
                active ? 'text-white shadow-sm' : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              {cat.name}
            </button>
          );
        })}
      </div>

      {/* Mode Switch */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div className="inline-flex bg-white border-2 border-slate-200 p-1 rounded-2xl">
          <button
            type="button"
            onClick={() => {
              chime('tap');
              setMode('explore');
            }}
            className={`px-4 py-2 rounded-xl text-sm font-bold cursor-pointer ${
              mode === 'explore' ? 'bg-[#FF7A2F] text-white' : 'text-slate-600'
            }`}
          >
            Explorar tarjetas ({catWords.length})
          </button>
          <button
            type="button"
            onClick={() => {
              chime('tap');
              startQuizRound();
            }}
            className={`px-4 py-2 rounded-xl text-sm font-bold cursor-pointer ${
              mode === 'quiz' ? 'bg-[#2596FF] text-white' : 'text-slate-600'
            }`}
          >
            Juego: Encuentra la palabra
          </button>
        </div>

        <span className="text-xs font-extrabold text-slate-500 bg-white px-3 py-1.5 rounded-full border border-slate-200">
          Biblioteca total: {words.length} palabras ilustradas
        </span>
      </div>

      {loading ? (
        <p className="text-center py-10 font-bold text-slate-500">Cargando palabras...</p>
      ) : mode === 'quiz' && quizTarget ? (
        <div className="bg-white rounded-[32px] border-2 border-blue-200 p-6 sm:p-8 text-center kid-card-shadow animate-soft-pop">
          <span className="inline-flex items-center gap-1.5 bg-blue-50 text-[#2596FF] font-extrabold text-xs px-3 py-1 rounded-full mb-3">
            <Sparkles className="w-3.5 h-3.5" /> Asociación visual
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-800 mb-2">
            Toca el dibujo de: <span className="text-[#FF7A2F]">{quizTarget.word}</span>
          </h2>
          <button
            type="button"
            onClick={() => speak(`¿Dónde está ${quizTarget.word}?`)}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#2596FF] mb-6 cursor-pointer hover:underline"
          >
            <Volume2 className="w-4 h-4" /> Escuchar de nuevo
          </button>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto">
            {quizOptions.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => handleQuizAnswer(opt)}
                className="bg-[#FFFDF8] hover:bg-orange-50 border-2 border-slate-200 border-b-4 rounded-3xl p-5 flex flex-col items-center gap-3 tactile-btn cursor-pointer"
              >
                <WordIllustration illustrationKey={opt.illustration_key} size={96} />
                <span className="font-display text-xl font-bold text-slate-800">{opt.word}</span>
              </button>
            ))}
          </div>
        </div>
      ) : (
        <>
          {/* Selected Word Spotlight */}
          {selectedWord && (
            <div className="mb-6 bg-white rounded-[32px] border-2 border-[#FDBA74] p-5 sm:p-6 kid-card-shadow animate-soft-pop">
              <div className="flex flex-col sm:flex-row items-center gap-6">
                <div className="w-32 h-32 rounded-3xl bg-[#FFF9F0] border-2 border-orange-100 flex items-center justify-center shrink-0">
                  <WordIllustration illustrationKey={selectedWord.illustration_key} size={108} />
                </div>
                <div className="flex-1 text-center sm:text-left">
                  <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mb-1">
                    <span className="text-xs font-extrabold uppercase tracking-wider bg-orange-100 text-[#D95B16] px-2.5 py-0.5 rounded-full">
                      {selectedWord.syllables}
                    </span>
                    <span className="text-xs font-bold bg-slate-100 text-slate-600 px-2.5 py-0.5 rounded-full">
                      {selectedWord.sound_hint}
                    </span>
                  </div>
                  <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-800">{selectedWord.word}</h2>
                  <p className="text-slate-600 font-semibold text-base sm:text-lg mt-1">{selectedWord.phrase}</p>
                  <button
                    type="button"
                    onClick={() => speak(`${selectedWord.word}. ${selectedWord.phrase}`)}
                    className="mt-3 inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-[#2596FF] text-white font-bold text-sm tactile-btn cursor-pointer"
                  >
                    <Volume2 className="w-4 h-4" /> Pronunciar otra vez
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Grid of Words */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3.5">
            {catWords.map((w) => {
              const isSelected = selectedWord?.id === w.id;
              const practiced = practicedIds.has(w.id);
              return (
                <button
                  key={w.id}
                  type="button"
                  onClick={() => handleTapWord(w)}
                  className={`relative rounded-3xl border-2 border-b-4 p-4 flex flex-col items-center gap-2 tactile-btn cursor-pointer transition ${
                    w.locked
                      ? 'bg-slate-100 border-slate-200 opacity-75'
                      : isSelected
                        ? 'bg-orange-50 border-[#FF7A2F]'
                        : 'bg-white border-slate-200 hover:border-[#2596FF]'
                  }`}
                >
                  {w.locked && (
                    <span className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center">
                      <Lock className="w-3.5 h-3.5" />
                    </span>
                  )}
                  {practiced && !w.locked && (
                    <span className="absolute top-2.5 right-2.5 text-[#14B88A]">
                      <CheckCircle2 className="w-5 h-5" />
                    </span>
                  )}
                  <WordIllustration illustrationKey={w.illustration_key} size={82} />
                  <span className="font-display font-bold text-lg text-slate-800">{w.word}</span>
                  <span className="text-[11px] font-bold text-slate-400">Nivel {w.level}</span>
                </button>
              );
            })}
          </div>
        </>
      )}
    </KidLayout>
  );
};
