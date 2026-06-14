import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import LoginForm from '../components/auth/LoginForm';
import SignupForm from '../components/auth/SignupForm';
import ParticleBackground from '../components/ui/ParticleBackground';

export default function AuthPage() {
  const { user, isLoading } = useAuth();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const [isLogin, setIsLogin] = useState(true);
  const [oauthError, setOauthError] = useState('');

  // Redirect already-logged-in users away from /auth
  useEffect(() => {
    if (!isLoading && user) {
      navigate(user.onboardingComplete ? '/map' : '/onboarding', { replace: true });
    }
  }, [user, isLoading, navigate]);

  // Show OAuth error from query param
  useEffect(() => {
    if (params.get('error') === 'oauth_failed') {
      setOauthError('Google sign-in failed. Please try again or use email.');
    }
    // Default to signup tab if coming from landing CTA
    if (params.get('mode') === 'signup') setIsLogin(false);
  }, [params]);

  // Show loading spinner while checking auth state
  if (isLoading) {
    return (
      <div
        className="min-h-screen flex items-center justify-center"
        style={{ background: 'linear-gradient(135deg, #0d0d2b 0%, #1a1a4e 50%, #2d1b4e 100%)' }}
      >
        <div className="text-center">
          <div className="text-5xl mb-4 animate-bounce">🪄</div>
          <div className="w-8 h-8 border-2 border-purple-400 border-t-transparent rounded-full animate-spin mx-auto" />
        </div>
      </div>
    );
  }

  // Don't render if already logged in (will redirect via useEffect)
  if (user) return null;

  return (
    <div
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #0d0d2b 0%, #1a1a4e 50%, #2d1b4e 100%)' }}
    >
      <ParticleBackground count={30} />

      <div className="relative z-10 w-full max-w-md mx-4">
        {/* Logo */}
        <div className="text-center mb-8">
          <button
            onClick={() => navigate('/')}
            className="inline-flex items-center gap-2 hover:opacity-80 transition-opacity"
          >
            <span className="text-4xl">🪄</span>
            <span className="text-white font-black text-2xl tracking-tight">INCANT</span>
          </button>
          <p className="text-purple-300/70 text-sm mt-2">
            {isLogin ? 'Welcome back, Apprentice' : 'Begin your magical journey'}
          </p>
        </div>

        {/* Card */}
        <div className="glass-card p-8" style={{ background: 'rgba(255,255,255,0.97)' }}>

          {/* Tabs */}
          <div className="flex bg-gray-100 rounded-xl p-1 mb-6">
            <button
              id="tab-login"
              onClick={() => { setIsLogin(true); setOauthError(''); }}
              className={`flex-1 py-2.5 rounded-lg text-sm font-bold transition-all ${
                isLogin ? 'bg-white shadow text-incant-purple' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              🔮 Sign In
            </button>
            <button
              id="tab-signup"
              onClick={() => { setIsLogin(false); setOauthError(''); }}
              className={`flex-1 py-2.5 rounded-lg text-sm font-bold transition-all ${
                !isLogin ? 'bg-white shadow text-incant-purple' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              ✨ Sign Up
            </button>
          </div>

          {/* OAuth error banner */}
          {oauthError && (
            <div className="mb-4 p-3 bg-red-50 border border-red-100 rounded-xl text-red-600 text-xs font-semibold">
              ⚠️ {oauthError}
            </div>
          )}

          {/* Form */}
          {isLogin
            ? <LoginForm onSwitch={() => setIsLogin(false)} />
            : <SignupForm onSwitch={() => setIsLogin(true)} />
          }

          {/* Divider + Google */}
          <div className="mt-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200" />
              </div>
              <div className="relative flex justify-center text-xs">
                <span className="bg-white px-3 text-gray-400 font-medium">or continue with</span>
              </div>
            </div>

            <button
              id="google-oauth-btn"
              type="button"
              onClick={() => window.location.href = 'http://localhost:5000/api/auth/google'}
              className="mt-4 w-full flex items-center justify-center gap-3 px-4 py-3 border border-gray-200 rounded-xl text-sm font-semibold text-gray-700 hover:bg-gray-50 hover:border-gray-300 transition-all"
            >
              <svg width="18" height="18" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              Continue with Google
            </button>
          </div>
        </div>

        {/* Footer */}
        <p className="text-center text-purple-300/40 text-xs mt-6">
          By continuing, you agree to our Terms & Privacy Policy
        </p>
      </div>
    </div>
  );
}
