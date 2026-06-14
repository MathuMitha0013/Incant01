import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Mail, Lock } from 'lucide-react';

export default function LoginForm({ onSwitch }) {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw]     = useState(false);
  const [error, setError]       = useState('');
  const [loading, setLoading]   = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim() || !password)  { setError('Please fill in all fields.'); return; }
    setError('');
    setLoading(true);
    try {
      const user = await login(email.trim().toLowerCase(), password);
      navigate(user.onboardingComplete ? '/map' : '/onboarding', { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid email or password.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      {/* Email */}
      <div>
        <label htmlFor="login-email" className="text-sm font-semibold text-gray-700 block mb-1">
          Email
        </label>
        <div className="relative">
          <Mail size={16} className="absolute left-3 top-3.5 text-gray-400" />
          <input
            id="login-email"
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="your@email.com"
            autoComplete="email"
            required
            className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-incant-purple focus:ring-2 focus:ring-incant-purple/20 text-sm transition-all"
          />
        </div>
      </div>

      {/* Password */}
      <div>
        <label htmlFor="login-password" className="text-sm font-semibold text-gray-700 block mb-1">
          Password
        </label>
        <div className="relative">
          <Lock size={16} className="absolute left-3 top-3.5 text-gray-400" />
          <input
            id="login-password"
            type={showPw ? 'text' : 'password'}
            value={password}
            onChange={e => setPassword(e.target.value)}
            placeholder="••••••••"
            autoComplete="current-password"
            required
            className="w-full pl-10 pr-10 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-incant-purple focus:ring-2 focus:ring-incant-purple/20 text-sm transition-all"
          />
          <button
            type="button"
            onClick={() => setShowPw(p => !p)}
            className="absolute right-3 top-3.5 text-gray-400 hover:text-gray-600 transition-colors"
          >
            {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        </div>
      </div>

      {/* Error */}
      {error && (
        <p className="text-red-500 text-xs bg-red-50 border border-red-100 p-3 rounded-lg flex items-center gap-2">
          ⚠️ {error}
        </p>
      )}

      {/* Submit */}
      <button
        id="login-submit"
        type="submit"
        disabled={loading}
        className="btn-primary w-full text-sm disabled:opacity-60"
      >
        {loading ? (
          <span className="flex items-center justify-center gap-2">
            <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            Entering the Academy...
          </span>
        ) : '🔮 Enter the Academy'}
      </button>

      <p className="text-center text-sm text-gray-500">
        New apprentice?{' '}
        <button
          type="button"
          onClick={onSwitch}
          className="text-incant-purple font-semibold hover:underline"
        >
          Create account
        </button>
      </p>
    </form>
  );
}
