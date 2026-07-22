import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function EyeIcon({ open }) {
  return (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      {open ? (
        <>
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </>
      ) : (
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />
      )}
    </svg>
  );
}

export default function LoginPage() {
  const navigate = useNavigate();
  const { login, authLoading } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPwd, setShowPwd] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    try {
      const payload = await login(email, password);
      navigate(payload.role === 'admin' ? '/admin' : '/user', { replace: true });
    } catch (err) {
      setError(err.message || 'Identifiants invalides.');
    }
  }

  const fieldStyle = {
    background: '#ffffff',
    border: '1px solid #cbd5e1',
  };
  function onFocus(e) { e.currentTarget.style.border = '1px solid rgba(96,165,250,0.8)'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(96,165,250,0.15)'; }
  function onBlur(e) { e.currentTarget.style.border = '1px solid #cbd5e1'; e.currentTarget.style.boxShadow = 'none'; }

  return (
    <div
      className="relative min-h-screen flex items-center justify-center p-4 overflow-hidden"
      style={{ background: 'linear-gradient(135deg,#eff6ff 0%,#f8fafc 52%,#dbeafe 100%)' }}
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full opacity-20" style={{ background: 'radial-gradient(circle,#60a5fa,transparent)' }} />
        <div className="absolute -bottom-32 -left-32 w-80 h-80 rounded-full opacity-15" style={{ background: 'radial-gradient(circle,#93c5fd,transparent)' }} />
      </div>

      <div className="relative w-full max-w-md">
        <div className="rounded-2xl p-8 shadow-2xl" style={{ background: '#ffffff', backdropFilter: 'blur(24px)', border: '1px solid #dbeafe', boxShadow: '0 24px 60px rgba(30,58,138,0.12)' }}>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center shadow-lg">
              <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
              </svg>
            </div>
            <div>
              <div className="text-sm font-bold tracking-widest text-slate-950" style={{ fontFamily: 'var(--font-display)' }}>LEONI</div>
              <div className="text-xs text-blue-300">PDR Control</div>
            </div>
          </div>

          <div className="mb-6">
            <p className="text-2xl font-bold text-slate-950" style={{ fontFamily: 'var(--font-display)', letterSpacing: '0.02em' }}>Connexion</p>
            <p className="text-sm text-blue-300 mt-1">Bienvenue, connectez-vous à votre espace.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-blue-200 mb-1.5">Adresse email</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" placeholder="vous@exemple.com"
                className="w-full rounded-xl px-4 py-3 text-sm text-slate-950 outline-none transition-all placeholder:text-slate-400"
                style={fieldStyle} onFocus={onFocus} onBlur={onBlur} />
            </div>
            <div>
              <label className="block text-sm font-medium text-blue-200 mb-1.5">Mot de passe</label>
              <div className="relative">
                <input type={showPwd ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)} required autoComplete="current-password" placeholder="••••••••"
                  className="w-full rounded-xl px-4 py-3 pr-11 text-sm text-slate-950 outline-none transition-all placeholder:text-slate-400"
                  style={fieldStyle} onFocus={onFocus} onBlur={onBlur} />
                <button type="button" onClick={() => setShowPwd((v) => !v)} className="absolute right-3 top-1/2 -translate-y-1/2 text-blue-400 hover:text-white transition-colors">
                  <EyeIcon open={showPwd} />
                </button>
              </div>
            </div>

            {error ? (
              <div className="flex items-start gap-2.5 rounded-xl px-4 py-3 text-sm" style={{ background: 'rgba(239,68,68,0.12)', border: '1px solid rgba(239,68,68,0.3)', color: '#fca5a5' }}>
                <svg className="w-4 h-4 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" /></svg>
                {error}
              </div>
            ) : null}

            <button type="submit" disabled={authLoading}
              className="w-full rounded-xl py-3 text-sm font-semibold text-white transition-all duration-200 disabled:opacity-60"
              style={{ background: 'linear-gradient(135deg,#1e3a8a,#1e40af)', boxShadow: '0 6px 16px rgba(30,64,175,0.24)' }}
              onMouseEnter={(e) => { if (!authLoading) { e.currentTarget.style.background = 'linear-gradient(135deg,#1e40af,#1d4ed8)'; e.currentTarget.style.transform = 'translateY(-1px)'; } }}
              onMouseLeave={(e) => { e.currentTarget.style.background = 'linear-gradient(135deg,#1e3a8a,#1e40af)'; e.currentTarget.style.transform = 'translateY(0)'; }}
            >
              {authLoading ? 'Connexion...' : 'Se connecter'}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-blue-300">
            Pas encore de compte ?{' '}
            <Link to="/register" className="font-semibold text-blue-300 hover:text-white transition-colors underline underline-offset-2">Créer un compte</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
