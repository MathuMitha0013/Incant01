import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './context/AuthContext';
import WelcomePage from './pages/WelcomePage';
import AuthPage from './pages/AuthPage';
import AuthCallbackPage from './pages/AuthCallbackPage';
import OnboardingPage from './pages/OnboardingPage';
import MapPage from './pages/MapPage';
import ChallengePage from './pages/ChallengePage';

function ProtectedRoute({ children, requireOnboarding = false }) {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: '#F8F7FF' }}>
        <div className="text-center">
          <div className="text-5xl mb-4 animate-bounce">🪄</div>
          <div className="text-incant-purple font-semibold">Summoning your academy...</div>
          <div className="w-8 h-8 border-2 border-incant-purple border-t-transparent rounded-full animate-spin mx-auto mt-3" />
        </div>
      </div>
    );
  }

  if (!user) return <Navigate to="/auth" replace />;

  if (requireOnboarding && !user.onboardingComplete) {
    return <Navigate to="/onboarding" replace />;
  }

  return children;
}

function AppRoutes() {
  const { user } = useAuth();

  return (
    <Routes>
      <Route path="/" element={user ? <Navigate to="/map" replace /> : <WelcomePage />} />
      <Route path="/auth" element={<AuthPage />} />
      <Route path="/auth/callback" element={<AuthCallbackPage />} />
      <Route
        path="/onboarding"
        element={
          <ProtectedRoute>
            <OnboardingPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/map"
        element={
          <ProtectedRoute requireOnboarding>
            <MapPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/challenge/:stageId"
        element={
          <ProtectedRoute requireOnboarding>
            <ChallengePage />
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: '#fff',
              border: '1px solid rgba(127,119,221,0.2)',
              boxShadow: '0 4px 20px rgba(127,119,221,0.15)',
              borderRadius: 12,
              color: '#1a1a2e',
              fontFamily: 'Inter, sans-serif',
              fontSize: 14,
              fontWeight: 600,
            },
          }}
        />
      </AuthProvider>
    </BrowserRouter>
  );
}
