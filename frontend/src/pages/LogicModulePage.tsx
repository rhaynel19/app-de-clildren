import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CheckCircle2, Lock, Sparkles } from 'lucide-react';
import { api, LogicGame } from '../api/client';
import { KidLayout } from '../components/AppShell';
import { TrinaMascot, TrinaMood } from '../components/TrinaMascot';
import { WordIllustration } from '../components/WordIllustration';
import { useApp } from '../context/AppContext';

interface MemoryCard {
  uid: string;
  pairId: string;
  label: string;
  flipped: boolean;
  matched: boolean;
}

const KIND_LABELS: Record<string, string> = {
  memory: 'Memoria',
  association: 'Asociación',
  classification: 'Clasificación',
  puzzle: 'Rompecabezas',
  sequence: 'Secuencia lógica',
  difference: 'Diferencias',
};

export const LogicModulePage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialGameId = searchParams.get('game');
  const { activeChild, speak, chime, updateActiveChildStars } = useApp();

  const [games, setGames] = useState<LogicGame[]>([]);
  const [activeGame, setActiveGame] = useState<LogicGame | null>(null);
  const [titoMood, setTitoMood] = useState<TrinaMood>('happy');
  const [titoMsg, setTitoMsg] = useState('¡Elige un juego de memoria, asociación, rompecabezas o lógica!');
  const [completedIds, setCompletedIds] = useState<Set<string>>(new Set());
  const [gameWon, setGameWon] = useState(false);

  // Memory state
  const [cards, setCards] = useState<MemoryCard[]>([]);
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);

  // Association state
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [matchedLefts, setMatchedLefts] = useState<Set<string>>(new Set());
  const [shuffledRights, setShuffledRights] = useState<{ leftId: string; id: string; label: string }[]>([]);

  // Classification state
  const [sortedItems, setSortedItems] = useState<Record<string, string>>({});
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);

  // Puzzle state
  const [placedOrders, setPlacedOrders] = useState<number[]>([]);

  useEffect(() => {
    api.getLogicGames().then((res) => {
      setGames(res.games);
      if (initialGameId) {
        const found = res.games.find((g) => g.id === initialGameId);
        if (found && !found.locked) startGame(found);
      }
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const celebrateWin = async (game: LogicGame) => {
    if (gameWon) return;
    chime('success');
    setGameWon(true);
    setTitoMood('cheering');
    setTitoMsg(`${game.feedback_success} ¡Ganaste 3 estrellas!`);
    speak(game.feedback_success);
    setCompletedIds((prev) => new Set(prev).add(game.id));

    if (activeChild) {
      try {
        const res = await api.logActivityCompletion({
          child_id: activeChild.id,
          module: 'logic',
          activity_id: game.id,
          activity_title: game.title,
          category: game.kind,
          level: game.level,
          stars_earned: 3,
          duration_seconds: 65,
        });
        updateActiveChildStars(res.stars_count);
      } catch {
        // ignore
      }
    }
  };

  const startGame = (game: LogicGame) => {
    if (game.locked) {
      chime('retry');
      setTitoMood('curious');
      setTitoMsg('Este juego está incluido en Pequeños Plus o Plan Familiar.');
      return;
    }

    chime('tap');
    setActiveGame(game);
    setGameWon(false);
    setTitoMood('curious');
    setTitoMsg(game.instruction);
    speak(`${game.title}. ${game.instruction}`);

    if (game.kind === 'memory' && game.pairs) {
      const deck: MemoryCard[] = game.pairs
        .flatMap((p) => [
          { uid: `${p.id}-a`, pairId: p.id, label: p.label, flipped: false, matched: false },
          { uid: `${p.id}-b`, pairId: p.id, label: p.label, flipped: false, matched: false },
        ])
        .sort(() => Math.random() - 0.5);
      setCards(deck);
      setFlippedIndices([]);
    } else if (game.kind === 'association' && game.connections) {
      setSelectedLeft(null);
      setMatchedLefts(new Set());
      const rights = game.connections
        .map((c) => ({ leftId: c.left.id, id: c.right.id, label: c.right.label }))
        .sort(() => Math.random() - 0.5);
      setShuffledRights(rights);
    } else if (game.kind === 'classification') {
      setSortedItems({});
      setSelectedItemId(null);
    } else if (game.kind === 'puzzle') {
      setPlacedOrders([]);
    }
  };

  // Memory card tap
  const handleCardFlip = (idx: number) => {
    if (!activeGame || gameWon) return;
    const card = cards[idx];
    if (card.flipped || card.matched || flippedIndices.length >= 2) return;

    chime('tap');
    const nextCards = cards.map((c, i) => (i === idx ? { ...c, flipped: true } : c));
    const nextFlipped = [...flippedIndices, idx];
    setCards(nextCards);
    setFlippedIndices(nextFlipped);

    if (nextFlipped.length === 2) {
      const [firstIdx, secondIdx] = nextFlipped;
      if (nextCards[firstIdx].pairId === nextCards[secondIdx].pairId) {
        chime('success');
        const matchedDeck = nextCards.map((c, i) =>
          i === firstIdx || i === secondIdx ? { ...c, matched: true } : c
        );
        setCards(matchedDeck);
        setFlippedIndices([]);
        if (matchedDeck.every((c) => c.matched)) {
          celebrateWin(activeGame);
        }
      } else {
        setTimeout(() => {
          setCards((prev) =>
            prev.map((c, i) => (i === firstIdx || i === secondIdx ? { ...c, flipped: false } : c))
          );
          setFlippedIndices([]);
        }, 850);
      }
    }
  };

  // Association match
  const handleRightPick = (rightItem: { leftId: string; id: string; label: string }) => {
    if (!activeGame || !selectedLeft || gameWon) return;
    if (rightItem.leftId === selectedLeft) {
      chime('success');
      const next = new Set(matchedLefts).add(selectedLeft);
      setMatchedLefts(next);
      setSelectedLeft(null);
      if (activeGame.connections && next.size === activeGame.connections.length) {
        celebrateWin(activeGame);
      }
    } else {
      chime('retry');
      setTitoMood('encouraging');
      setTitoMsg('¡Casi! Pensemos juntos cuál combina mejor.');
      setSelectedLeft(null);
    }
  };

  // Classification bucket tap
  const handleBucketTap = (bucketId: string) => {
    if (!activeGame || !selectedItemId || !activeGame.items || gameWon) return;
    const item = activeGame.items.find((it) => it.id === selectedItemId);
    if (!item) return;

    if (item.bucket === bucketId) {
      chime('success');
      const next = { ...sortedItems, [item.id]: bucketId };
      setSortedItems(next);
      setSelectedItemId(null);
      if (Object.keys(next).length === activeGame.items.length) {
        celebrateWin(activeGame);
      }
    } else {
      chime('retry');
      setTitoMood('encouraging');
      setTitoMsg(`Mira bien a ${item.label}. ¿En cuál canasta va mejor?`);
    }
  };

  // Puzzle piece tap
  const handlePuzzlePiece = (order: number) => {
    if (!activeGame || !activeGame.pieces || gameWon) return;
    const expectedNext = placedOrders.length + 1;
    if (order === expectedNext) {
      chime('success');
      const next = [...placedOrders, order];
      setPlacedOrders(next);
      if (next.length === activeGame.pieces.length) {
        celebrateWin(activeGame);
      }
    } else {
      chime('retry');
      setTitoMood('encouraging');
      setTitoMsg(`Busquemos primero la pieza número ${expectedNext}.`);
    }
  };

  return (
    <KidLayout title="Pienso y descubro" backTo="/kid">
      <div className="mb-4">
        <TrinaMascot size="sm" mood={titoMood} message={titoMsg} />
      </div>

      {activeGame ? (
        <div className="bg-white rounded-[32px] border-2 border-emerald-200 p-5 sm:p-8 kid-card-shadow animate-soft-pop">
          <div className="flex items-center justify-between gap-2 mb-4">
            <span className="text-xs font-extrabold uppercase tracking-wider bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full">
              {KIND_LABELS[activeGame.kind]} · Nivel {activeGame.level}
            </span>
            <button
              type="button"
              onClick={() => setActiveGame(null)}
              className="text-sm font-bold text-slate-500 hover:text-slate-800 cursor-pointer"
            >
              Ver todos los juegos ({games.length})
            </button>
          </div>

          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-800 mb-5">{activeGame.title}</h2>

          {/* MEMORY GAME */}
          {activeGame.kind === 'memory' && (
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 max-w-2xl mx-auto">
              {cards.map((c, idx) => (
                <button
                  key={c.uid}
                  type="button"
                  onClick={() => handleCardFlip(idx)}
                  className={`aspect-square rounded-3xl border-2 border-b-4 flex flex-col items-center justify-center p-2 tactile-btn cursor-pointer transition ${
                    c.matched
                      ? 'bg-emerald-50 border-emerald-400'
                      : c.flipped
                        ? 'bg-white border-[#2596FF]'
                        : 'bg-gradient-to-br from-[#2596FF] to-[#1D4ED8] border-[#1E40AF] text-white'
                  }`}
                >
                  {c.flipped || c.matched ? (
                    <>
                      <WordIllustration illustrationKey={c.pairId} size={64} />
                      <span className="font-display font-bold text-xs sm:text-sm text-slate-800 mt-1">{c.label}</span>
                    </>
                  ) : (
                    <span className="font-display text-3xl font-bold">?</span>
                  )}
                </button>
              ))}
            </div>
          )}

          {/* ASSOCIATION GAME */}
          {activeGame.kind === 'association' && activeGame.connections && (
            <div className="grid grid-cols-2 gap-4 sm:gap-8 max-w-2xl mx-auto">
              <div className="space-y-3">
                {activeGame.connections.map((conn) => {
                  const matched = matchedLefts.has(conn.left.id);
                  const selected = selectedLeft === conn.left.id;
                  return (
                    <button
                      key={conn.left.id}
                      type="button"
                      disabled={matched}
                      onClick={() => {
                        chime('tap');
                        setSelectedLeft(conn.left.id);
                        speak(conn.left.label);
                      }}
                      className={`w-full rounded-3xl border-2 border-b-4 p-3 flex items-center gap-3 tactile-btn cursor-pointer ${
                        matched
                          ? 'bg-emerald-50 border-emerald-400 opacity-75'
                          : selected
                            ? 'bg-orange-50 border-[#FF7A2F]'
                            : 'bg-white border-slate-200'
                      }`}
                    >
                      <WordIllustration illustrationKey={conn.left.id} size={56} />
                      <span className="font-display font-bold text-slate-800">{conn.left.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="space-y-3">
                {shuffledRights.map((r) => {
                  const matched = matchedLefts.has(r.leftId);
                  return (
                    <button
                      key={r.id}
                      type="button"
                      disabled={matched || !selectedLeft}
                      onClick={() => handleRightPick(r)}
                      className={`w-full rounded-3xl border-2 border-b-4 p-3 flex items-center gap-3 tactile-btn cursor-pointer ${
                        matched
                          ? 'bg-emerald-50 border-emerald-400 opacity-75'
                          : selectedLeft
                            ? 'bg-blue-50/40 border-blue-300 hover:border-[#2596FF]'
                            : 'bg-slate-50 border-slate-200'
                      }`}
                    >
                      <WordIllustration illustrationKey={r.id} size={56} />
                      <span className="font-display font-bold text-slate-800">{r.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* CLASSIFICATION GAME */}
          {activeGame.kind === 'classification' && activeGame.buckets && activeGame.items && (
            <div className="space-y-6 max-w-2xl mx-auto">
              <div className="grid grid-cols-2 gap-4">
                {activeGame.buckets.map((b) => (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => handleBucketTap(b.id)}
                    className={`rounded-3xl border-2 border-dashed p-5 text-center cursor-pointer transition ${
                      selectedItemId
                        ? 'border-[#14B88A] bg-emerald-50/60 hover:bg-emerald-50'
                        : 'border-slate-300 bg-slate-50'
                    }`}
                  >
                    <h3 className="font-display text-xl font-bold text-slate-800 mb-2">{b.label}</h3>
                    <div className="flex flex-wrap justify-center gap-2 min-h-12">
                      {activeGame.items!
                        .filter((it) => sortedItems[it.id] === b.id)
                        .map((it) => (
                          <div key={it.id} className="bg-white rounded-2xl p-1.5 border border-emerald-300">
                            <WordIllustration illustrationKey={it.id} size={44} />
                          </div>
                        ))}
                    </div>
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap justify-center gap-3">
                {activeGame.items
                  .filter((it) => !sortedItems[it.id])
                  .map((it) => (
                    <button
                      key={it.id}
                      type="button"
                      onClick={() => {
                        chime('tap');
                        setSelectedItemId(it.id);
                        speak(it.label);
                      }}
                      className={`rounded-3xl border-2 border-b-4 p-3 flex flex-col items-center gap-1 cursor-pointer tactile-btn ${
                        selectedItemId === it.id ? 'bg-orange-50 border-[#FF7A2F]' : 'bg-white border-slate-200'
                      }`}
                    >
                      <WordIllustration illustrationKey={it.id} size={64} />
                      <span className="font-display font-bold text-sm">{it.label}</span>
                    </button>
                  ))}
              </div>
            </div>
          )}

          {/* PUZZLE GAME */}
          {activeGame.kind === 'puzzle' && activeGame.pieces && (
            <div className="space-y-6 max-w-xl mx-auto">
              <div className="grid grid-cols-2 gap-3 bg-emerald-50 p-4 rounded-3xl border-2 border-emerald-200">
                {activeGame.pieces.map((p) => {
                  const placed = placedOrders.includes(p.order);
                  return (
                    <div
                      key={p.order}
                      className={`h-28 rounded-2xl border-2 flex flex-col items-center justify-center ${
                        placed ? 'bg-white border-emerald-400 animate-soft-pop' : 'border-dashed border-emerald-300 bg-white/50'
                      }`}
                    >
                      {placed ? (
                        <>
                          <WordIllustration illustrationKey={p.illustration_key} size={64} />
                          <span className="text-xs font-bold text-slate-700">{p.label}</span>
                        </>
                      ) : (
                        <span className="font-display text-2xl font-bold text-emerald-400">#{p.order}</span>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="flex flex-wrap justify-center gap-3">
                {[...activeGame.pieces]
                  .sort((a, b) => b.order - a.order)
                  .filter((p) => !placedOrders.includes(p.order))
                  .map((p) => (
                    <button
                      key={p.order}
                      type="button"
                      onClick={() => handlePuzzlePiece(p.order)}
                      className="bg-white border-2 border-slate-200 border-b-4 rounded-3xl p-3 flex flex-col items-center gap-1 cursor-pointer tactile-btn hover:border-[#14B88A]"
                    >
                      <span className="text-xs font-extrabold text-[#14B88A]">Pieza {p.order}</span>
                      <WordIllustration illustrationKey={p.illustration_key} size={60} />
                      <span className="text-xs font-bold text-slate-700">{p.label}</span>
                    </button>
                  ))}
              </div>
            </div>
          )}

          {/* SEQUENCE GAME */}
          {activeGame.kind === 'sequence' && activeGame.pattern && activeGame.options && (
            <div className="space-y-6 max-w-2xl mx-auto text-center">
              <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 bg-slate-50 p-4 rounded-3xl">
                {activeGame.pattern.map((key, idx) => (
                  <div key={idx} className="bg-white rounded-2xl p-2 border border-slate-200">
                    <WordIllustration illustrationKey={key} size={56} />
                  </div>
                ))}
                <div className="w-16 h-16 rounded-2xl border-2 border-dashed border-[#2596FF] bg-blue-50 flex items-center justify-center font-display text-2xl font-bold text-[#2596FF]">
                  ?
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 max-w-md mx-auto">
                {activeGame.options.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={gameWon}
                    onClick={() => {
                      if (opt.id === activeGame.expected) {
                        celebrateWin(activeGame);
                      } else {
                        chime('retry');
                        setTitoMood('encouraging');
                        setTitoMsg('Mira cómo se repiten: Sol, Luna, Sol, Luna...');
                      }
                    }}
                    className="bg-white border-2 border-slate-200 border-b-4 rounded-3xl p-4 flex flex-col items-center gap-2 cursor-pointer tactile-btn hover:border-[#14B88A]"
                  >
                    <WordIllustration illustrationKey={opt.id} size={64} />
                    <span className="font-display font-bold text-slate-800">{opt.label}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* DIFFERENCE GAME */}
          {activeGame.kind === 'difference' && activeGame.items && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl mx-auto">
              {activeGame.items.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  disabled={gameWon}
                  onClick={() => {
                    if (item.is_different) {
                      celebrateWin(activeGame);
                    } else {
                      chime('retry');
                      setTitoMood('encouraging');
                      setTitoMsg(`${item.label} es una fruta. ¡Busca el que NO es fruta!`);
                    }
                  }}
                  className="bg-white border-2 border-slate-200 border-b-4 rounded-3xl p-4 flex flex-col items-center gap-2 cursor-pointer tactile-btn hover:border-[#14B88A]"
                >
                  <WordIllustration illustrationKey={item.id} size={76} />
                  <span className="font-display font-bold text-slate-800">{item.label}</span>
                </button>
              ))}
            </div>
          )}

          {gameWon && (
            <div className="mt-6 pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 animate-soft-pop">
              <div className="flex items-center gap-2 text-emerald-700 font-extrabold">
                <Sparkles className="w-5 h-5" />
                <span>{activeGame.feedback_success}</span>
              </div>
              <button
                type="button"
                onClick={() => setActiveGame(null)}
                className="px-5 py-3 rounded-2xl bg-[#14B88A] hover:bg-[#0D8C68] text-white font-display font-bold cursor-pointer tactile-btn"
              >
                Elegir otro juego
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {games.map((g) => {
            const done = completedIds.has(g.id);
            return (
              <button
                key={g.id}
                type="button"
                onClick={() => startGame(g)}
                className={`text-left rounded-3xl border-2 border-b-4 p-4 tactile-btn cursor-pointer flex flex-col justify-between ${
                  g.locked
                    ? 'bg-slate-100 border-slate-200 opacity-75'
                    : 'bg-white border-slate-200 hover:border-[#14B88A]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[11px] font-extrabold bg-emerald-50 text-emerald-700 px-2.5 py-0.5 rounded-full">
                      {KIND_LABELS[g.kind]}
                    </span>
                    {g.locked ? (
                      <Lock className="w-4 h-4 text-amber-600" />
                    ) : done ? (
                      <CheckCircle2 className="w-5 h-5 text-[#14B88A]" />
                    ) : (
                      <span className="text-xs font-bold text-slate-400">Nivel {g.level}</span>
                    )}
                  </div>
                  <h3 className="font-display font-bold text-lg text-slate-800">{g.title}</h3>
                  <p className="text-xs text-slate-500 font-semibold mt-1">{g.instruction}</p>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </KidLayout>
  );
};
