import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { DemoFrameWrapper } from './components/AppShell';
import { AppProvider, useApp } from './context/AppContext';
import { ActivityLibraryPage } from './pages/ActivityLibraryPage';
import { CreateProfilePage } from './pages/CreateProfilePage';
import { EmotionsModulePage } from './pages/EmotionsModulePage';
import { KidHomePage } from './pages/KidHomePage';
import { LanguageModulePage } from './pages/LanguageModulePage';
import { LogicModulePage } from './pages/LogicModulePage';
import { ParentAuthPage } from './pages/ParentAuthPage';
import { ParentDashboardPage } from './pages/ParentDashboardPage';
import { ParentProgressPage } from './pages/ParentProgressPage';
import { ParentSettingsPage } from './pages/ParentSettingsPage';
import { RewardsPage } from './pages/RewardsPage';
import { SelectAgePage } from './pages/SelectAgePage';
import { SubscriptionPage } from './pages/SubscriptionPage';
import { VocabularyModulePage } from './pages/VocabularyModulePage';
import { WelcomePage } from './pages/WelcomePage';
import { PrivacyPage } from './pages/PrivacyPage';

const RequireAuth: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { parent, loading } = useApp();
  if (loading) return <div className="p-10 text-center font-bold text-slate-500">Cargando Trin∆lize Pequeños...</div>;
  if (!parent) return <Navigate to="/auth" replace />;
  return <>{children}</>;
};

const RequireParentUnlock: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { parent, parentUnlocked, loading } = useApp();
  if (loading) return <div className="p-10 text-center font-bold text-slate-500">Cargando...</div>;
  if (!parent) return <Navigate to="/auth" replace />;
  if (!parentUnlocked) return <Navigate to="/kid" replace />;
  return <>{children}</>;
};

export const App: React.FC = () => {
  return (
    <AppProvider>
      <BrowserRouter>
        <DemoFrameWrapper>
          <Routes>
            {/* 1. Bienvenida */}
            <Route path="/" element={<WelcomePage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            {/* 2. Registro e inicio de sesión de padres */}
            <Route path="/auth" element={<ParentAuthPage />} />
            {/* 3. Creación del perfil infantil */}
            <Route
              path="/onboarding/profile"
              element={
                <RequireAuth>
                  <CreateProfilePage />
                </RequireAuth>
              }
            />
            {/* 4. Selección de edad */}
            <Route
              path="/onboarding/age"
              element={
                <RequireAuth>
                  <SelectAgePage />
                </RequireAuth>
              }
            />
            {/* 5. Pantalla principal del niño */}
            <Route
              path="/kid"
              element={
                <RequireAuth>
                  <KidHomePage />
                </RequireAuth>
              }
            />
            {/* 6. Biblioteca de actividades */}
            <Route
              path="/kid/library"
              element={
                <RequireAuth>
                  <ActivityLibraryPage />
                </RequireAuth>
              }
            />
            {/* 7. Mi primer vocabulario */}
            <Route
              path="/kid/vocabulary"
              element={
                <RequireAuth>
                  <VocabularyModulePage />
                </RequireAuth>
              }
            />
            {/* 8. Hablo y me expreso */}
            <Route
              path="/kid/language"
              element={
                <RequireAuth>
                  <LanguageModulePage />
                </RequireAuth>
              }
            />
            {/* 9. Pienso y descubro */}
            <Route
              path="/kid/logic"
              element={
                <RequireAuth>
                  <LogicModulePage />
                </RequireAuth>
              }
            />
            {/* 10. Mis emociones */}
            <Route
              path="/kid/emotions"
              element={
                <RequireAuth>
                  <EmotionsModulePage />
                </RequireAuth>
              }
            />
            {/* 11. Pantalla de recompensas */}
            <Route
              path="/kid/rewards"
              element={
                <RequireAuth>
                  <RewardsPage />
                </RequireAuth>
              }
            />
            {/* 12. Panel de padres */}
            <Route
              path="/parent"
              element={
                <RequireParentUnlock>
                  <ParentDashboardPage />
                </RequireParentUnlock>
              }
            />
            {/* 13. Seguimiento de actividades */}
            <Route
              path="/parent/progress"
              element={
                <RequireParentUnlock>
                  <ParentProgressPage />
                </RequireParentUnlock>
              }
            />
            {/* 14. Configuración y seguridad */}
            <Route
              path="/parent/settings"
              element={
                <RequireParentUnlock>
                  <ParentSettingsPage />
                </RequireParentUnlock>
              }
            />
            {/* 15. Pantalla de suscripción */}
            <Route
              path="/parent/subscription"
              element={
                <RequireParentUnlock>
                  <SubscriptionPage />
                </RequireParentUnlock>
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </DemoFrameWrapper>
      </BrowserRouter>
    </AppProvider>
  );
};

export default App;
