import React, { useEffect, useState } from 'react';
import { Printer } from 'lucide-react';
import { api, DashboardData } from '../api/client';
import { ParentLayout } from '../components/AppShell';
import { useApp } from '../context/AppContext';

export const ParentProgressPage: React.FC = () => {
  const { activeChild } = useApp();
  const [data, setData] = useState<DashboardData | null>(null);

  useEffect(() => {
    if (!activeChild) return;
    api.getDashboard(activeChild.id).then(setData);
  }, [activeChild]);

  return (
    <ParentLayout title="Seguimiento de Actividades">
      {!data ? (
        <p className="py-10 text-center text-slate-500 font-bold">Selecciona o crea un perfil infantil.</p>
      ) : (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-slate-200">
            <div>
              <h2 className="font-display text-xl font-bold text-slate-800">
                Historial de {data.child.nickname} ({data.child.age_years} años)
              </h2>
              <p className="text-xs text-slate-500">
                Registro de actividades completadas, categorías trabajadas y palabras exploradas.
              </p>
            </div>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 text-slate-700 font-bold text-sm hover:bg-slate-50 cursor-pointer"
            >
              <Printer className="w-4 h-4" /> Imprimir resumen
            </button>
          </div>

          <div className="grid lg:grid-cols-[1.4fr_1fr] gap-6">
            <div className="bg-white rounded-2xl border border-slate-200 p-5">
              <h3 className="font-display text-lg font-bold text-slate-800 mb-3">Actividades recientes</h3>
              {data.recent_activities.length === 0 ? (
                <p className="text-sm text-slate-500 py-4">Aún no hay actividades registradas.</p>
              ) : (
                <div className="divide-y divide-slate-100">
                  {data.recent_activities.map((act) => (
                    <div key={act.id} className="py-3 flex items-center justify-between gap-3">
                      <div>
                        <p className="font-bold text-sm text-slate-800">{act.activity_title}</p>
                        <p className="text-xs text-slate-500">
                          {act.module} · {act.category} · Nivel {act.level} ·{' '}
                          {new Date(act.completed_at).toLocaleDateString('es-DO')}
                        </p>
                      </div>
                      <span className="text-xs font-extrabold bg-amber-50 text-amber-700 px-2.5 py-1 rounded-full shrink-0">
                        +{act.stars_earned} ★
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="space-y-6">
              <div className="bg-white rounded-2xl border border-slate-200 p-5">
                <h3 className="font-display text-lg font-bold text-slate-800 mb-3">Palabras practicadas</h3>
                {data.words_practiced.length === 0 ? (
                  <p className="text-sm text-slate-500">Explora tarjetas en Mi primer vocabulario.</p>
                ) : (
                  <div className="flex flex-wrap gap-2">
                    {data.words_practiced.map((w) => (
                      <span
                        key={w.word_id}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-orange-50 border border-orange-200 text-xs font-bold text-orange-900"
                      >
                        <span>{w.word_text}</span>
                        <span className="text-orange-600">×{w.times_practiced}</span>
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="bg-white rounded-2xl border border-slate-200 p-5">
                <h3 className="font-display text-lg font-bold text-slate-800 mb-3">Categorías más trabajadas</h3>
                <div className="space-y-2">
                  {data.categories_worked.map((c) => (
                    <div key={c.category} className="flex items-center justify-between text-sm">
                      <span className="font-semibold text-slate-700 capitalize">{c.category}</span>
                      <span className="font-bold text-slate-500">{c.interactions} interacciones</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </ParentLayout>
  );
};
