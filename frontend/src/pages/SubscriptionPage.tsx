import React, { useEffect, useState } from 'react';
import { CheckCircle2, CreditCard, ShieldCheck, Sparkles } from 'lucide-react';
import { api, PlanInfo } from '../api/client';
import { ParentLayout } from '../components/AppShell';
import { ParentalGateModal } from '../components/ParentalGateModal';
import { useApp } from '../context/AppContext';

export const SubscriptionPage: React.FC = () => {
  const { refreshSession } = useApp();
  const [plans, setPlans] = useState<PlanInfo[]>([]);
  const [currentPlan, setCurrentPlan] = useState<'free' | 'plus' | 'family'>('free');
  const [gatewayNote, setGatewayNote] = useState('');
  const [pendingPlan, setPendingPlan] = useState<'free' | 'plus' | 'family' | null>(null);
  const [message, setMessage] = useState('');

  const load = () => {
    api.getPlans().then((res) => {
      setPlans(res.plans);
      setCurrentPlan(res.current_plan);
      setGatewayNote(res.payment_gateway_status.note);
    });
  };

  useEffect(() => {
    load();
  }, []);

  const handleConfirmSwitch = async (pin: string) => {
    if (!pendingPlan) return;
    const res = await api.switchDemoPlan(pendingPlan, pin);
    setPendingPlan(null);
    setCurrentPlan(res.current_plan);
    setMessage(res.message);
    await refreshSession();
  };

  return (
    <ParentLayout title="Suscripción y Planes Comerciales">
      <div className="mb-6 bg-amber-50 border border-amber-200 rounded-2xl p-4 flex items-start gap-3 text-xs sm:text-sm text-amber-950">
        <CreditCard className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
        <div>
          <strong>Modo Demostración Comercial:</strong> {gatewayNote}
        </div>
      </div>

      {message && (
        <div className="mb-5 rounded-2xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm font-bold text-emerald-800">
          {message}
        </div>
      )}

      <div className="grid md:grid-cols-3 gap-5 mb-6">
        {plans.map((plan) => {
          const isCurrent = plan.code === currentPlan;
          return (
            <div
              key={plan.code}
              className={`rounded-3xl border-2 p-6 flex flex-col justify-between bg-white ${
                plan.popular ? 'border-[#FF7A2F] shadow-md' : 'border-slate-200'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <h2 className="font-display text-xl font-bold text-slate-800">{plan.name}</h2>
                  {plan.popular && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-extrabold bg-orange-100 text-[#D95B16] px-2.5 py-0.5 rounded-full">
                      <Sparkles className="w-3 h-3" /> Popular
                    </span>
                  )}
                </div>
                <p className="font-display text-3xl font-bold text-slate-900 mb-1">{plan.billing_label}</p>
                <p className="text-xs text-slate-500 mb-4">{plan.tagline}</p>

                <ul className="space-y-2.5 mb-6">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2 text-sm text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-[#14B88A] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                disabled={isCurrent}
                onClick={() => setPendingPlan(plan.code)}
                className={`w-full py-3 rounded-2xl font-bold text-sm cursor-pointer transition ${
                  isCurrent
                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 cursor-default'
                    : 'bg-[#2596FF] hover:bg-[#1570C9] text-white'
                }`}
              >
                {isCurrent ? 'Plan activo actualmente' : `Probar ${plan.name} (Demo)`}
              </button>
            </div>
          );
        })}
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 p-5 flex items-start gap-3 text-sm text-slate-600">
        <ShieldCheck className="w-5 h-5 text-[#2596FF] shrink-0 mt-0.5" />
        <div>
          <strong className="text-slate-800">Licencias Institucionales (Colegios y Centros Infantiles):</strong> La
          arquitectura modular de Trin∆lize Pequeños está preparada para incorporar cuentas multi-aula, paneles docentes y
          facturación B2B en la siguiente fase comercial.
        </div>
      </div>

      <ParentalGateModal
        open={Boolean(pendingPlan)}
        onClose={() => setPendingPlan(null)}
        onSuccess={handleConfirmSwitch}
        title="Confirmar cambio de plan (Demo)"
        subtitle="Protegido por control parental. No se realizará ningún cobro."
      />
    </ParentLayout>
  );
};
