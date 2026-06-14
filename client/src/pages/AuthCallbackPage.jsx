import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function AuthCallbackPage() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const { loginWithToken } = useAuth();
  const [status, setStatus] = useState('Signing you in with Google…');

  useEffect(() => {
    async function handleCallback() {
      const token = params.get('token');
      const error = params.get('error');

      if (error || !token) {
        setStatus('Login failed. Redirecting…');
        setTimeout(() => navigate('/auth?error=oauth_failed', { replace: true }), 1500);
        return;
      }

      try {
        // Use loginWithToken — updates AuthContext state + localStorage
        const user = await loginWithToken(token);

        // Navigate based on onboarding status
        if (user.onboardingComplete) {
          navigate('/map', { replace: true });
        } else {
          navigate('/onboarding', { replace: true });
        }
      } catch (err) {
        console.error('OAuth callback error:', err);
        setStatus('Something went wrong. Redirecting…');
        localStorage.removeItem('incant_token');
        setTimeout(() => navigate('/auth', { replace: true }), 1500);
      }
    }

    handleCallback();
  }, []); // run once on mount

  return (
    <div
      className="min-h-screen flex items-center justify-center"
      style={{ background: 'linear-gradient(135deg, #0d0d2b 0%, #1a1a4e 50%, #2d1b4e 100%)' }}
    >
      <div className="text-center">
        <div className="text-6xl mb-6 animate-bounce">🪄</div>
        <div className="text-white font-bold text-xl mb-3">{status}</div>
        <div className="w-10 h-10 border-2 border-purple-400 border-t-transparent rounded-full animate-spin mx-auto" />
      </div>
    </div>
  );
}
