import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, Play } from 'lucide-react';
import { api, LibraryItem } from '../api/client';
import { KidLayout } from '../components/AppShell';
import { TrinaMascot } from '../components/TrinaMascot';
import { useApp } from '../context/AppContext';

export const ActivityLibraryPage: React.FC = () => {
  const navigate = useNavigate();
  const { activeChild, chime } = useApp();
  const [items, setItems] = useState<LibraryItem[]>([]);
  const [moduleFilter, setModuleFilter] = useState<string>('');
  const [levelFilter, setLevelFilter] = useState<number | ''>(activeChild?.level || '');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    api
      .getLibrary(moduleFilter || undefined, levelFilter === '' ? undefined : levelFilter)
      .then((res) => setItems(res.items))
      .finally(() => setLoading(false));
  }, [moduleFilter, levelFilter]);

  const moduleBadges: Record<string, string> = {
    vocabulary: 'bg-orange-100 text-orange-800',
    language: 'bg-blue-100 text-blue-800',
    logic: 'bg-emerald-100 text-emerald-800',
    emotions: 'bg-violet-100 text-violet-800',
  };

  return (
    <KidLayout title="Biblioteca de actividades" backTo="/kid">
      <div className="mb-5">
        <TrinaMascot
          size="sm"
          mood="curious"
          message="Aquí puedes elegir cualquier actividad por tema o nivel de edad."
        />
      </div>

      {/* Filters */}
      <div className="bg-white rounded-3xl border-2 border-slate-200 p-4 mb-5 flex flex-col sm:flex-row gap-3 justify-between">
        <div className="flex flex-wrap gap-2">
          {[
            { id: '', label: 'Todos los módulos' },
            { id: 'vocabulary', label: 'Vocabulario' },
            { id: 'language', label: 'Hablo y me expreso' },
            { id: 'logic', label: 'Pienso y descubro' },
            { id: 'emotions', label: 'Mis emociones' },
          ].map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => {
                chime('tap');
                setModuleFilter(m.id);
              }}
              className={`px-3.5 py-2 rounded-2xl text-xs sm:text-sm font-bold cursor-pointer transition ${
                moduleFilter === m.id ? 'bg-slate-800 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-2">
          {[
            { val: '' as const, label: 'Todas las edades' },
            { val: 1 as const, label: '3 años' },
            { val: 2 as const, label: '4 años' },
            { val: 3 as const, label: '5 años' },
          ].map((lv) => (
            <button
              key={String(lv.val)}
              type="button"
              onClick={() => {
                chime('tap');
                setLevelFilter(lv.val);
              }}
              className={`px-3 py-2 rounded-2xl text-xs sm:text-sm font-bold cursor-pointer transition ${
                levelFilter === lv.val ? 'bg-[#2596FF] text-white' : 'bg-blue-50 text-blue-700 hover:bg-blue-100'
              }`}
            >
              {lv.label}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <p className="text-center py-10 text-slate-500 font-bold">Cargando actividades...</p>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {items.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                chime('tap');
                navigate(item.route);
              }}
              className="text-left bg-white rounded-3xl border-2 border-slate-200 border-b-4 p-4 hover:border-[#2596FF] tactile-btn cursor-pointer flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className={`text-[11px] font-extrabold px-2.5 py-0.5 rounded-full ${moduleBadges[item.module] || 'bg-slate-100'}`}>
                    {item.module_label}
                  </span>
                  <span className="text-xs font-bold text-slate-400">Nivel {item.level}</span>
                </div>
                <h3 className="font-display font-bold text-lg text-slate-800 mb-1">{item.title}</h3>
                <p className="text-xs text-slate-500 font-semibold">{item.count_label}</p>
              </div>

              <div className="mt-4 flex items-center justify-between">
                {item.locked ? (
                  <span className="inline-flex items-center gap-1 text-xs font-extrabold text-amber-700 bg-amber-50 px-2.5 py-1 rounded-full">
                    <Lock className="w-3.5 h-3.5" /> Pequeños Plus
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-xs font-extrabold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                    Disponible
                  </span>
                )}
                <span className="w-9 h-9 rounded-2xl bg-slate-100 text-slate-700 flex items-center justify-center">
                  <Play className="w-4 h-4 fill-current" />
                </span>
              </div>
            </button>
          ))}
        </div>
      )}
    </KidLayout>
  );
};
