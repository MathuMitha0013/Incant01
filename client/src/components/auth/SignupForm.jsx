import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Mail, Lock } from 'lucide-react';

export default function SignupForm({ onSwitch }) {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm]   = useState('');
  const [showPw, setShowPw]     = useState(false);
  const [error, setError]       = useState('');
  const [loading, setLoading]   = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!email.trim())             { setError('Email is required.'); return; }
    if (password.length < 6)       { setError('Password must be at least 6 characters.'); return; }
    if (password !== confirm)      { setError("Passwords don't match!"); return; }

    setLoading(true);
    try {
      await signup(email.trim().toLowerCase(), password);
      navigate('/onboarding', { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || 'Signup failed. Try again.');
    } finally {
      setLoading(false);
    }
  };

  const strength = password.length === 0 ? 0
    : password.length < 6 ? 1
    : password.length < 10 ? 2
    : 3;
  const strengthLabel = ['', 'Weak', 'Good', 'Strong'];
  const strengthColor = ['', '#ef4444', '#f59e0b', '#10b981'];

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      {/* Email */}
      <div>
        <label htmlFor="signup-email" className="text-sm font-semibold text-gray-700 block mb-1">
          Email
        </label>
        <div className="relative">
          <Mail size={16} className="absolute left-3 top-3.5 text-gray-400" />
          <input
            id="signup-email"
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
        <label htmlFor="signup-password" className="text-sm font-semibold text-gray-700 block mb-1">
          Password
        </label>
        <div className="relative">
          <Lock size={16} className="absolute left-3 top-3.5 text-gray-400" />
          <input
            id="signup-password"
            type={showPw ? 'text' : 'password'}
            value={password}
            onChange={e => setPassword(e.target.value)}
            placeholder="Min. 6 characters"
            autoComplete="new-password"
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
        {/* Password strength bar */}
        {password.length > 0 && (
          <div className="mt-2 space-y-1">
            <div className="flex gap-1">
              {[1, 2, 3].map(i => (
                <div
                  key={i}
                  className="h-1 flex-1 rounded-full transition-all duration-300"
                  style={{ background: strength >= i ? strengthColor[strength] : '#e5e7eb' }}
                />
              ))}
            </div>
            <p className="text-xs font-semibold" style={{ color: strengthColor[strength] }}>
              {strengthLabel[strength]}
            </p>
          </div>
        )}
      </div>

      {/* Confirm Password */}
      <div>
        <label htmlFor="signup-confirm" className="text-sm font-semibold text-gray-700 block mb-1">
          Confirm Password
        </label>
        <div className="relative">
          <Lock size={16} className="absolute left-3 top-3.5 text-gray-400" />
          <input
            id="signup-confirm"
            type="password"
            value={confirm}
            onChange={e => setConfirm(e.target.value)}
            placeholder="Repeat password"
            autoComplete="new-password"
            required
            className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-incant-purple focus:ring-2 focus:ring-incant-purple/20 text-sm transition-all"
          />
          {confirm.length > 0 && (
            <span className="absolute right-3 top-3.5 text-sm">
              {confirm === password ? '✅' : '❌'}
            </span>
          )}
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
        id="signup-submit"
        type="submit"
        disabled={loading}
        className="btn-primary w-full text-sm disabled:opacity-60"
      >
        {loading ? (
          <span className="flex items-center justify-center gap-2">
            <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            Enrolling you in the Academy...
          </span>
        ) : '✨ Begin Your Journey'}
      </button>

      <p className="text-center text-sm text-gray-500">
        Already enrolled?{' '}
        <button
          type="button"
          onClick={onSwitch}
          className="text-incant-purple font-semibold hover:underline"
        >
          Sign in
        </button>
      </p>
    </form>
  );
}
