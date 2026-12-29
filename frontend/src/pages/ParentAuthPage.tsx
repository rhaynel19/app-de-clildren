import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowLeft, KeyRound, Mail, Shield, Sparkles, User } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const ParentAuthPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const initialMode = searchParams.get('mode') === 'register' ? 'register' : 'login';

  const { loginParent, registerParent, loginDemo, chime } = useApp();
  const [mode, setMode] = useState<'login' | 'register'>(initialMode);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [pin, setPin] = useState('1234');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setBusy(true);
    chime('tap');
    try {
      if (mode === 'register') {
        await registerParent({ full_name: fullName, email, password, parental_pin: pin });
        navigate('/onboarding/profile');
      } else {
        const list = await loginParent(email, password);
        navigate(list.length > 0 ? '/kid' : '/onboarding/profile');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'No pudimos completar el acceso.');
    } finally {
      setBusy(false);
    }
  };

  const handleDemo = async () => {
    setError('');
    setBusy(true);
    try {
      const list = await loginDemo();
      navigate(list.length > 0 ? '/kid' : '/onboarding/profile');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al cargar cuenta demo.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F4F8FD] px-4 py-6 flex flex-col items-center justify-center">
      <div className="max-w-md w-full">
        <button
          type="button"
          onClick={() => navigate('/')}
          className="inline-flex items-center gap-2 text-slate-600 hover:text-slate-900 font-bold text-sm mb-4 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" /> Volver a bienvenida
        </button>

        <div className="bg-white rounded-[28px] border-2 border-slate-200 p-6 sm:p-8 shadow-lg">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-11 h-11 rounded-2xl bg-[#2596FF] text-white font-display font-bold text-xl flex items-center justify-center">
              ∆
            </div>
            <div>
              <h1 className="font-display text-2xl font-bold text-slate-800">Acceso para Padres</h1>
              <p className="text-xs text-slate-500">Gestiona perfiles infantiles y revisa el progreso.</p>
            </div>
          </div>

          <div className="grid grid-cols-2 bg-slate-100 p-1 rounded-2xl mb-5">
            <button
              type="button"
              onClick={() => {
                setMode('login');
                setError('');
              }}
              className={`py-2.5 rounded-xl font-bold text-sm cursor-pointer transition ${
                mode === 'login' ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500'
              }`}
            >
              Iniciar sesión
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('register');
                setError('');
              }}
              className={`py-2.5 rounded-xl font-bold text-sm cursor-pointer transition ${
                mode === 'register' ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500'
              }`}
            >
              Crear cuenta
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'register' && (
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">Nombre del padre, madre o tutor</label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Ej. Ana Rodríguez"
                    className="w-full pl-10 pr-4 py-3 rounded-2xl border-2 border-slate-200 focus:border-[#2596FF] outline-none"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1">Correo electrónico</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="familia@ejemplo.com"
                  className="w-full pl-10 pr-4 py-3 rounded-2xl border-2 border-slate-200 focus:border-[#2596FF] outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1">Contraseña</label>
              <div className="relative">
                <KeyRound className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Mínimo 6 caracteres"
                  className="w-full pl-10 pr-4 py-3 rounded-2xl border-2 border-slate-200 focus:border-[#2596FF] outline-none"
                />
              </div>
            </div>

            {mode === 'register' && (
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">
                  PIN parental de seguridad (4 dígitos)
                </label>
                <div className="relative">
                  <Shield className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    inputMode="numeric"
                    pattern="\d{4,6}"
                    maxLength={6}
                    required
                    value={pin}
                    onChange={(e) => setPin(e.target.value.replace(/\D/g, ''))}
                    className="w-full pl-10 pr-4 py-3 rounded-2xl border-2 border-slate-200 focus:border-[#2596FF] outline-none tracking-widest font-bold"
                  />
                </div>
                <p className="text-xs text-slate-500 mt-1">
                  Protegerá ajustes, compras y eliminación de perfiles infantiles.
                </p>
              </div>
            )}

            {error && <p className="text-sm font-bold text-rose-600 bg-rose-50 px-3 py-2 rounded-xl">{error}</p>}

            <button
              type="submit"
              disabled={busy}
              className="w-full py-3.5 rounded-2xl bg-[#2596FF] hover:bg-[#1570C9] text-white font-display font-bold text-lg shadow-sm cursor-pointer disabled:opacity-60"
            >
              {busy ? 'Procesando...' : mode === 'register' ? 'Registrarme y crear perfil' : 'Entrar'}
            </button>
          </form>

          <div className="mt-5 pt-5 border-t border-slate-100">
            <button
              type="button"
              onClick={handleDemo}
              disabled={busy}
              className="w-full py-3 rounded-2xl bg-amber-50 hover:bg-amber-100 border-2 border-amber-200 text-amber-900 font-bold text-sm flex items-center justify-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-amber-600" />
              <span>Entrar con Familia Demo (Mateo 4 años y Camila 3 años)</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
