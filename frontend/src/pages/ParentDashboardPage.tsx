import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Activity, BookOpen, Calendar, HeartHandshake, Info, Sparkles, Star } from 'lucide-react';
import { api, DashboardData } from '../api/client';
import { ParentLayout } from '../components/AppShell';
import { useApp } from '../context/AppContext';

export const ParentDashboardPage: React.FC = () => {
  const { profiles, activeChild, setActiveChildId } = useApp();
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!activeChild) {
      setLoading(false);
      return;
    }
    setLoading(true);
    api
      .getDashboard(activeChild.id)
      .then(setData)
      .finally(() => setLoading(false));
  }, [activeChild]);

  return (
    <ParentLayout title="Panel de Padres y Tutores">
      {profiles.length > 0 && (
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-slate-200">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-extrabold uppercase text-slate-500">Perfil consultado:</span>
            {profiles.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setActiveChildId(p.id)}
                className={`px-3.5 py-1.5 rounded-xl text-sm font-bold cursor-pointer transition ${
                  p.id === activeChild?.id
                    ? 'bg-[#2596FF] text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {p.nickname} ({p.age_years} años · Nivel {p.level})
              </button>
            ))}
          </div>
          <Link to="/parent/progress" className="text-sm font-bold text-[#2596FF] hover:underline">
            Ver detalle completo →
          </Link>
        </div>
      )}

      {loading ? (
        <p className="py-12 text-center font-bold text-slate-500">Cargando indicadores...</p>
      ) : !data ? (
        <div className="bg-white rounded-3xl border border-slate-200 p-8 text-center">
          <p className="font-bold text-slate-700 mb-3">Aún no hay un perfil infantil creado.</p>
          <Link to="/onboarding/profile" className="px-5 py-2.5 rounded-xl bg-[#FF7A2F] text-white font-bold">
            Crear perfil infantil
          </Link>
        </div>
      ) : (
        <div className="space-y-6">
          {/* KPI Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                label: 'Actividades completadas',
                value: data.summary.total_activities,
                sub: `${data.summary.total_minutes} min jugados`,
                Icon: Activity,
                color: 'bg-blue-50 text-[#2596FF]',
              },
              {
                label: 'Palabras practicadas',
                value: data.summary.words_practiced_count,
                sub: 'De 100 ilustradas',
                Icon: BookOpen,
                color: 'bg-orange-50 text-[#FF7A2F]',
              },
              {
                label: 'Frecuencia de uso',
                value: `${data.summary.active_days_last_7} días`,
                sub: 'En los últimos 7 días',
                Icon: Calendar,
                color: 'bg-emerald-50 text-[#14B88A]',
              },
              {
                label: 'Estrellas e insignias',
                value: data.child.stars_count,
                sub: `${data.summary.badges_unlocked_count} insignias`,
                Icon: Star,
                color: 'bg-amber-50 text-amber-500',
              },
            ].map(({ label, value, sub, Icon, color }) => (
              <div key={label} className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs">
                <div className={`w-10 h-10 rounded-xl ${color} flex items-center justify-center mb-3`}>
                  <Icon className="w-5 h-5" />
                </div>
                <p className="text-xs font-bold text-slate-500">{label}</p>
                <p className="font-display text-2xl sm:text-3xl font-bold text-slate-800 mt-0.5">{value}</p>
                <p className="text-xs text-slate-400 font-semibold mt-0.5">{sub}</p>
              </div>
            ))}
          </div>

          {/* Visual Charts Row */}
          <div className="grid lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl border border-slate-200 p-5">
              <h2 className="font-display text-lg font-bold text-slate-800 mb-4">Categorías y módulos trabajados</h2>
              <div className="space-y-3">
                {data.modules_breakdown.map((m) => {
                  const maxVal = Math.max(1, ...data.modules_breakdown.map((x) => x.count));
                  const pct = Math.round((m.count / maxVal) * 100);
                  return (
                    <div key={m.module}>
                      <div className="flex justify-between text-xs font-bold text-slate-700 mb-1">
                        <span>{m.label}</span>
                        <span>{m.count} actividades</span>
                      </div>
                      <div className="h-3 rounded-full bg-slate-100 overflow-hidden">
                        <div className="h-full rounded-full bg-[#2596FF] transition-all" style={{ width: `${pct}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-5">
              <h2 className="font-display text-lg font-bold text-slate-800 mb-4">Frecuencia semanal (7 días)</h2>
              <div className="grid grid-cols-7 gap-2 items-end h-36 pt-4">
                {data.weekly_frequency.map((d) => {
                  const maxAct = Math.max(1, ...data.weekly_frequency.map((x) => x.activities));
                  const heightPct = d.activities === 0 ? 8 : Math.max(20, Math.round((d.activities / maxAct) * 100));
                  return (
                    <div key={d.date} className="flex flex-col items-center h-full justify-end gap-1.5">
                      <span className="text-xs font-bold text-slate-500">{d.activities}</span>
                      <div
                        className={`w-full max-w-[34px] rounded-t-xl transition-all ${
                          d.activities > 0 ? 'bg-[#14B88A]' : 'bg-slate-100'
                        }`}
                        style={{ height: `${heightPct}%` }}
                      />
                      <span className="text-[11px] font-bold text-slate-600">{d.day}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Skills Stimulated + Offline Family Recommendations */}
          <div className="grid lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl border border-slate-200 p-5">
              <h2 className="font-display text-lg font-bold text-slate-800 mb-3 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[#FF7A2F]" />
                Habilidades estimuladas
              </h2>
              <div className="space-y-3">
                {data.skills_stimulated.map((sk) => (
                  <div key={sk.skill} className="flex items-center justify-between bg-slate-50 rounded-xl px-4 py-3">
                    <div>
                      <p className="font-bold text-sm text-slate-800">{sk.skill}</p>
                      <p className="text-xs text-slate-500">{sk.level_note}</p>
                    </div>
                    <span className="text-xs font-extrabold bg-white border border-slate-200 px-3 py-1 rounded-full text-slate-700">
                      {sk.sessions} sesiones
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-5">
              <h2 className="font-display text-lg font-bold text-slate-800 mb-3 flex items-center gap-2">
                <HeartHandshake className="w-5 h-5 text-[#14B88A]" />
                Actividades recomendadas fuera de la pantalla
              </h2>
              <div className="space-y-3">
                {data.offline_recommendations.map((rec) => (
                  <div key={rec.title} className="rounded-xl border border-emerald-100 bg-emerald-50/50 p-3.5">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <h3 className="font-bold text-sm text-slate-800">{rec.title}</h3>
                      <span className="text-[11px] font-extrabold text-emerald-700 bg-white px-2 py-0.5 rounded-full">
                        {rec.duration}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600">{rec.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Ethical Disclaimer */}
          <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4 flex items-start gap-3 text-xs sm:text-sm text-blue-950">
            <Info className="w-5 h-5 text-[#2596FF] shrink-0 mt-0.5" />
            <p>{data.ethical_notice}</p>
          </div>
        </div>
      )}
    </ParentLayout>
  );
};
