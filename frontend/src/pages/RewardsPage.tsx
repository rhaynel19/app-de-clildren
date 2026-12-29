import React, { useEffect, useState } from 'react';
import { Award, Lock, Star } from 'lucide-react';
import { api, RewardsData } from '../api/client';
import { KidLayout } from '../components/AppShell';
import { TrinaMascot } from '../components/TrinaMascot';
import { useApp } from '../context/AppContext';

export const RewardsPage: React.FC = () => {
  const { activeChild } = useApp();
  const [data, setData] = useState<RewardsData | null>(null);

  useEffect(() => {
    if (!activeChild) return;
    api.getRewards(activeChild.id).then(setData);
  }, [activeChild]);

  return (
    <KidLayout title="Mis recompensas" backTo="/kid">
      <div className="mb-5">
        <TrinaMascot
          size="sm"
          mood="cheering"
          message={
            data
              ? `¡${data.nickname}, llevas ${data.stars_count} estrellas descubiertas jugando con alegría!`
              : '¡Cada paso que das jugando merece una sonrisa!'
          }
        />
      </div>

      {data && (
        <>
          <div className="bg-gradient-to-r from-amber-100 via-yellow-50 to-orange-100 rounded-[32px] border-2 border-amber-200 p-6 mb-6 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-3xl bg-amber-400 text-white flex items-center justify-center shadow-sm">
                <Star className="w-9 h-9 fill-white" />
              </div>
              <div>
                <p className="text-xs font-extrabold uppercase tracking-wider text-amber-800">Estrellas acumuladas</p>
                <h2 className="font-display text-4xl font-bold text-slate-800">{data.stars_count}</h2>
              </div>
            </div>
            <p className="text-sm font-bold text-amber-900 max-w-md">{data.message}</p>
          </div>

          <h3 className="font-display text-xl font-bold text-slate-800 mb-3">
            Insignias educativas ({data.unlocked_count} de {data.total_badges})
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {data.badges.map((b) => (
              <div
                key={b.badge_code}
                className={`rounded-3xl border-2 p-5 transition ${
                  b.unlocked ? 'bg-white border-amber-300 shadow-sm' : 'bg-slate-50 border-slate-200 opacity-75'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                      b.unlocked ? 'bg-amber-100 text-amber-600' : 'bg-slate-200 text-slate-400'
                    }`}
                  >
                    {b.unlocked ? <Award className="w-7 h-7" /> : <Lock className="w-6 h-6" />}
                  </div>
                  <span
                    className={`text-xs font-extrabold px-2.5 py-1 rounded-full ${
                      b.unlocked ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-200 text-slate-600'
                    }`}
                  >
                    {b.unlocked ? 'Desbloqueada' : 'Por descubrir'}
                  </span>
                </div>
                <h4 className="font-display font-bold text-lg text-slate-800">{b.title}</h4>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">{b.description}</p>
              </div>
            ))}
          </div>
        </>
      )}
    </KidLayout>
  );
};
