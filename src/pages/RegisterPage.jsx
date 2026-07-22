import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function RegisterPage() {
  const navigate = useNavigate();
  const { register, authLoading } = useAuth();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    try {
      const payload = await register(name, email, password);
      navigate(payload.role === 'admin' ? '/admin' : '/user', { replace: true });
    } catch (err) {
      setError(err.message || 'Impossible de créer le compte.');
    }
  }

  const fieldStyle = { background: '#ffffff', border: '1px solid #cbd5e1' };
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
            <p className="text-2xl font-bold text-slate-950" style={{ fontFamily: 'var(--font-display)', letterSpacing: '0.02em' }}>Inscription</p>
            <p className="text-sm text-blue-300 mt-1">Créez votre accès à la plateforme.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-blue-200 mb-1.5">Nom complet</label>
              <input type="text" value={name} onChange={(e) => setName(e.target.value)} required autoComplete="name" placeholder="Jean Dupont"
                className="w-full rounded-xl px-4 py-3 text-sm text-slate-950 outline-none transition-all placeholder:text-slate-400"
                style={fieldStyle} onFocus={onFocus} onBlur={onBlur} />
            </div>
            <div>
              <label className="block text-sm font-medium text-blue-200 mb-1.5">Adresse email</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" placeholder="vous@exemple.com"
                className="w-full rounded-xl px-4 py-3 text-sm text-slate-950 outline-none transition-all placeholder:text-slate-400"
                style={fieldStyle} onFocus={onFocus} onBlur={onBlur} />
            </div>
            <div>
              <label className="block text-sm font-medium text-blue-200 mb-1.5">Mot de passe</label>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={6} autoComplete="new-password" placeholder="Min. 6 caractères"
                className="w-full rounded-xl px-4 py-3 text-sm text-slate-950 outline-none transition-all placeholder:text-slate-400"
                style={fieldStyle} onFocus={onFocus} onBlur={onBlur} />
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
              {authLoading ? 'Création...' : 'Créer mon compte'}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-blue-300">
            Déjà inscrit ?{' '}
            <Link to="/login" className="font-semibold text-blue-300 hover:text-white transition-colors underline underline-offset-2">Se connecter</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
