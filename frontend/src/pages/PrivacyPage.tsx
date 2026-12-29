import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ShieldCheck } from 'lucide-react';

export const PrivacyPage: React.FC = () => {
  return (
    <main className="min-h-screen bg-[#FFFDF8] px-4 py-8">
      <article className="max-w-3xl mx-auto bg-white rounded-[32px] border-2 border-slate-200 p-6 sm:p-10">
        <Link to="/" className="inline-flex items-center gap-2 text-sm font-bold text-[#2596FF] mb-6">
          <ArrowLeft className="w-4 h-4" /> Volver a Trin∆lize Pequeños
        </Link>

        <div className="flex items-center gap-3 mb-5">
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-[#14B88A] flex items-center justify-center">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wide text-slate-500">Última actualización</p>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-800">Privacidad Infantil</h1>
          </div>
        </div>

        <div className="space-y-5 text-sm sm:text-base leading-relaxed text-slate-700">
          <p>
            Trin∆lize Pequeños es una herramienta educativa de estimulación temprana. No ofrece diagnósticos,
            tratamientos ni reemplaza la orientación de profesionales infantiles.
          </p>
          <section>
            <h2 className="font-display text-lg font-bold text-slate-800 mb-2">Datos que usa el prototipo</h2>
            <p>
              La cuenta familiar puede contener nombre del adulto, correo electrónico y PIN protegido. Los perfiles
              infantiles pueden contener un apodo, edad, avatar, preferencias y progreso educativo.
            </p>
          </section>
          <section>
            <h2 className="font-display text-lg font-bold text-slate-800 mb-2">Datos que no recopilamos</h2>
            <ul className="list-disc pl-5 space-y-1">
              <li>No solicitamos ubicación ni seguimiento de movimiento.</li>
              <li>No mostramos publicidad dirigida ni habilitamos chats entre menores.</li>
              <li>No almacenamos grabaciones de voz en el MVP.</li>
              <li>No solicitamos fotografías, documentos ni información bancaria.</li>
            </ul>
          </section>
          <section>
            <h2 className="font-display text-lg font-bold text-slate-800 mb-2">Uso y control parental</h2>
            <p>
              El progreso se presenta a padres y tutores para apoyar el uso educativo fuera y dentro de la aplicación.
              Los cambios sensibles, cambios de plan y eliminación de perfiles requieren verificación con el PIN
              parental.
            </p>
          </section>
          <section>
            <h2 className="font-display text-lg font-bold text-slate-800 mb-2">Eliminación de datos</h2>
            <p>
              Desde el área de Seguridad, un adulto autorizado puede eliminar un perfil infantil y sus registros
              asociados. También puede eliminar la cuenta familiar completa usando el PIN parental; esta acción elimina
              permanentemente los perfiles y registros asociados.
            </p>
          </section>
          <section>
            <h2 className="font-display text-lg font-bold text-slate-800 mb-2">Contacto</h2>
            <p>
              Trin∆lize SRL debe publicar aquí su correo de soporte, responsable de datos y dirección legal antes
              de enviar la aplicación a revisión.
            </p>
          </section>
        </div>
      </article>
    </main>
  );
};
