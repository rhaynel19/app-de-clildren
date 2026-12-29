import React, { useState } from 'react';
import { Lock, ShieldCheck, X } from 'lucide-react';
import { api } from '../api/client';
import { useApp } from '../context/AppContext';

interface ParentalGateModalProps {
  open: boolean;
  onClose: () => void;
  onSuccess: (pin: string) => void;
  title?: string;
  subtitle?: string;
}

export const ParentalGateModal: React.FC<ParentalGateModalProps> = ({
  open,
  onClose,
  onSuccess,
  title = 'Zona de Padres y Tutores',
  subtitle = 'Ingresa tu PIN parental de seguridad para continuar.',
}) => {
  const { parent, unlockParentArea } = useApp();
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      await api.verifyPin(pin);
      unlockParentArea();
      const verifiedPin = pin;
      setPin('');
      onSuccess(verifiedPin);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'PIN incorrecto.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl border-2 border-slate-200 max-w-md w-full p-6 shadow-xl animate-soft-pop">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 text-[#2596FF] flex items-center justify-center">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h2 className="font-display text-xl font-bold text-slate-800">{title}</h2>
              <p className="text-sm text-slate-500">{subtitle}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:bg-slate-100 hover:text-slate-600 cursor-pointer"
            aria-label="Cerrar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {parent?.is_demo && (
          <div className="mb-4 rounded-2xl bg-amber-50 border border-amber-200 px-4 py-2.5 text-sm text-amber-900">
            <strong>Cuenta Demo:</strong> El PIN parental de prueba es <code className="font-bold">1234</code>.
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1.5">PIN parental (4 a 6 dígitos)</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                inputMode="numeric"
                pattern="\d{4,6}"
                maxLength={6}
                value={pin}
                onChange={(e) => setPin(e.target.value.replace(/\D/g, ''))}
                placeholder="••••"
                autoFocus
                required
                className="w-full pl-10 pr-4 py-3 rounded-2xl border-2 border-slate-200 focus:border-[#2596FF] outline-none text-lg tracking-widest font-bold"
              />
            </div>
          </div>

          {error && <p className="text-sm font-semibold text-rose-600 bg-rose-50 px-3 py-2 rounded-xl">{error}</p>}

          <div className="flex gap-3 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-3 rounded-2xl border-2 border-slate-200 font-bold text-slate-600 hover:bg-slate-50 cursor-pointer"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={busy || pin.length < 4}
              className="flex-1 py-3 rounded-2xl bg-[#2596FF] hover:bg-[#1570C9] disabled:opacity-50 text-white font-bold shadow-sm cursor-pointer"
            >
              {busy ? 'Verificando...' : 'Desbloquear'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
