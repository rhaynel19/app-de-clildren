import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, Plus, ShieldCheck, Trash2, Volume2 } from 'lucide-react';
import { api, ChildProfile } from '../api/client';
import { ParentLayout } from '../components/AppShell';
import { ParentalGateModal } from '../components/ParentalGateModal';
import { useApp } from '../context/AppContext';

export const ParentSettingsPage: React.FC = () => {
  const navigate = useNavigate();
  const { profiles, refreshSession, logout } = useApp();

  const [pendingDelete, setPendingDelete] = useState<ChildProfile | null>(null);
  const [statusMsg, setStatusMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [currentPin, setCurrentPin] = useState('');
  const [newPin, setNewPin] = useState('');
  const [confirmAccountDelete, setConfirmAccountDelete] = useState(false);

  const handleSpeedChange = async (child: ChildProfile, speed: 'slow' | 'normal') => {
    setStatusMsg('');
    await api.updateProfile(child.id, { narration_speed: speed });
    await refreshSession();
    setStatusMsg(`Velocidad de narración actualizada para ${child.nickname}.`);
  };

  const handleAgeChange = async (child: ChildProfile, age: 1 | 2 | 3 | 4 | 5) => {
    setStatusMsg('');
    await api.updateProfile(child.id, { age_years: age });
    await refreshSession();
    setStatusMsg(`Nivel actualizado para ${child.nickname} (${age} años).`);
  };

  const handleConfirmDelete = async (pin: string) => {
    if (!pendingDelete) return;
    setErrorMsg('');
    try {
      const res = await api.deleteProfile(pendingDelete.id, pin);
      setPendingDelete(null);
      await refreshSession();
      setStatusMsg(res.message);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'No se pudo eliminar el perfil.');
    }
  };

  const handleUpdatePin = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMsg('');
    setErrorMsg('');
    try {
      const res = await api.updatePin(currentPin, newPin);
      setCurrentPin('');
      setNewPin('');
      setStatusMsg(res.message);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Error al actualizar el PIN.');
    }
  };

  const handleConfirmAccountDelete = async (pin: string) => {
    setErrorMsg('');
    try {
      const res = await api.deleteAccount(pin);
      setConfirmAccountDelete(false);
      logout();
      navigate('/', { replace: true });
      setStatusMsg(res.message);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'No se pudo eliminar la cuenta.');
    }
  };

  return (
    <ParentLayout title="Configuración y Seguridad Infantil">
      {statusMsg && (
        <div className="mb-4 rounded-2xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm font-bold text-emerald-800">
          {statusMsg}
        </div>
      )}
      {errorMsg && (
        <div className="mb-4 rounded-2xl bg-rose-50 border border-rose-200 px-4 py-3 text-sm font-bold text-rose-700">
          {errorMsg}
        </div>
      )}

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Profiles Management */}
        <section className="bg-white rounded-2xl border border-slate-200 p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-slate-800">Perfiles infantiles</h2>
            <button
              type="button"
              onClick={() => navigate('/onboarding/profile')}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#2596FF] text-white font-bold text-xs cursor-pointer"
            >
              <Plus className="w-4 h-4" /> Nuevo perfil
            </button>
          </div>

          <div className="space-y-3">
            {profiles.map((child) => (
              <div key={child.id} className="rounded-2xl border border-slate-200 p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-display font-bold text-lg text-slate-800">{child.nickname}</h3>
                    <p className="text-xs text-slate-500">
                      {child.age_years} años · Nivel {child.level} · {child.stars_count} estrellas
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPendingDelete(child)}
                    className="inline-flex items-center gap-1 text-xs font-bold text-rose-600 hover:bg-rose-50 px-3 py-2 rounded-xl cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" /> Eliminar datos
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-3 text-xs">
                  <div className="flex items-center gap-1.5">
                    <span className="font-bold text-slate-600">Edad:</span>
                    {([1, 2, 3, 4, 5] as const).map((age) => (
                      <button
                        key={age}
                        type="button"
                        onClick={() => handleAgeChange(child, age)}
                        className={`px-2.5 py-1 rounded-lg font-bold cursor-pointer ${
                          child.age_years === age ? 'bg-slate-800 text-white' : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {age} años
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center gap-1.5">
                    <Volume2 className="w-3.5 h-3.5 text-slate-500" />
                    <span className="font-bold text-slate-600">Voz:</span>
                    {(['slow', 'normal'] as const).map((spd) => (
                      <button
                        key={spd}
                        type="button"
                        onClick={() => handleSpeedChange(child, spd)}
                        className={`px-2.5 py-1 rounded-lg font-bold cursor-pointer ${
                          child.narration_speed === spd ? 'bg-[#2596FF] text-white' : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {spd === 'slow' ? 'Pausada' : 'Normal'}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Security & Privacy */}
        <section className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-5">
            <h2 className="font-display text-lg font-bold text-slate-800 mb-3 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[#14B88A]" />
              Garantías de Privacidad Infantil
            </h2>
            <ul className="space-y-2 text-sm text-slate-700">
              <li>• Sin publicidad dirigida ni enlaces externos en el modo niño.</li>
              <li>• Sin chats entre menores ni IA generativa conversacional libre.</li>
              <li>• Sin geolocalización ni solicitud de datos sensibles del menor.</li>
              <li>• Sin almacenamiento de grabaciones de voz en el MVP.</li>
              <li>• Eliminación inmediata en cascada de perfil e historial bajo PIN parental.</li>
            </ul>
          </div>

          <form onSubmit={handleUpdatePin} className="bg-white rounded-2xl border border-slate-200 p-5 space-y-3">
            <h2 className="font-display text-lg font-bold text-slate-800 flex items-center gap-2">
              <Lock className="w-5 h-5 text-[#2596FF]" />
              Cambiar PIN parental
            </h2>
            <div className="grid sm:grid-cols-2 gap-3">
              <input
                type="password"
                inputMode="numeric"
                maxLength={6}
                required
                value={currentPin}
                onChange={(e) => setCurrentPin(e.target.value.replace(/\D/g, ''))}
                placeholder="PIN actual"
                className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-bold"
              />
              <input
                type="password"
                inputMode="numeric"
                maxLength={6}
                required
                value={newPin}
                onChange={(e) => setNewPin(e.target.value.replace(/\D/g, ''))}
                placeholder="Nuevo PIN (4-6 dígitos)"
                className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-bold"
              />
            </div>
            <button
              type="submit"
              className="px-4 py-2.5 rounded-xl bg-slate-800 text-white font-bold text-sm cursor-pointer"
            >
              Actualizar PIN
            </button>
          </form>

          <div className="bg-rose-50 rounded-2xl border border-rose-200 p-5">
            <h2 className="font-display text-lg font-bold text-rose-900 mb-2">Eliminar cuenta familiar</h2>
            <p className="text-sm text-rose-800 mb-3">
              Elimina permanentemente la cuenta adulta, todos los perfiles infantiles y sus datos asociados.
            </p>
            <button
              type="button"
              onClick={() => setConfirmAccountDelete(true)}
              className="px-4 py-2.5 rounded-xl border-2 border-rose-300 bg-white text-rose-700 font-bold text-sm cursor-pointer"
            >
              Eliminar cuenta completa
            </button>
          </div>
        </section>
      </div>

      <ParentalGateModal
        open={Boolean(pendingDelete)}
        onClose={() => setPendingDelete(null)}
        onSuccess={handleConfirmDelete}
        title={`Eliminar perfil de ${pendingDelete?.nickname || ''}`}
        subtitle="Esta acción elimina permanentemente su historial de actividades, palabras e insignias."
      />
      <ParentalGateModal
        open={confirmAccountDelete}
        onClose={() => setConfirmAccountDelete(false)}
        onSuccess={handleConfirmAccountDelete}
        title="Eliminar cuenta familiar"
        subtitle="Esta acción es permanente y elimina todos los perfiles y registros asociados."
      />
    </ParentLayout>
  );
};
