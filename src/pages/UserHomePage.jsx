import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import Layout, { HomeIcon, UserCircleIcon } from '../components/Layout';
import PdrDashboard from '../components/PdrDashboard';

function ProfileSection({ user }) {
  const fields = [
    { label: 'Nom complet', value: user?.name },
    { label: 'Adresse email', value: user?.email },
    { label: 'Rôle', value: user?.role },
    { label: 'Identifiant', value: user?._id },
  ];

  return (
    <div className="max-w-2xl">
      <div className="rounded-2xl p-6 mb-6 flex items-center gap-5"
        style={{ background: '#ffffff', border: '1px solid #e2e8f0', boxShadow: '0 4px 16px rgba(15,23,42,0.05)' }}>
        <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-2xl font-bold text-white flex-shrink-0"
          style={{ background: 'linear-gradient(135deg,#1e3a8a,#1e40af)', boxShadow: '0 8px 24px rgba(30,64,175,0.25)' }}>
          {user?.name?.[0]?.toUpperCase() ?? 'U'}
        </div>
        <div>
          <p className="text-xl font-bold text-slate-950" style={{ fontFamily: 'var(--font-display)' }}>{user?.name}</p>
          <p className="text-blue-700 text-sm mt-0.5">{user?.email}</p>
          <span className="mt-2 inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize"
            style={user?.role === 'admin'
              ? { background: 'rgba(251,191,36,0.15)', border: '1px solid rgba(251,191,36,0.35)', color: '#fde68a' }
              : { background: 'rgba(59,130,246,0.15)', border: '1px solid rgba(59,130,246,0.35)', color: '#93c5fd' }}>
            {user?.role}
          </span>
        </div>
      </div>

      <div className="rounded-2xl overflow-hidden" style={{ background: '#ffffff', border: '1px solid #e2e8f0', boxShadow: '0 4px 16px rgba(15,23,42,0.05)' }}>
        <div className="px-6 py-4" style={{ borderBottom: '1px solid #e2e8f0' }}>
          <p className="text-sm font-semibold text-slate-950">Informations du compte</p>
        </div>
        <dl>
          {fields.map((f) => (
            <div key={f.label} className="flex items-center justify-between px-6 py-4" style={{ borderBottom: '1px solid #f1f5f9' }}>
              <dt className="text-sm text-blue-700">{f.label}</dt>
              <dd className="text-sm font-medium text-slate-950 font-mono truncate max-w-xs">{f.value || '—'}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

export default function UserHomePage() {
  const { user } = useAuth();
  const [activeSection, setActiveSection] = useState('dashboard');

  const navItems = [
    { id: 'dashboard', label: 'Dashboard PDR', icon: HomeIcon },
    { id: 'profile', label: 'Mon Profil', icon: UserCircleIcon },
  ];

  const titles = { dashboard: 'Dashboard PDR', profile: 'Mon Profil' };

  return (
    <Layout navItems={navItems} activeItem={activeSection} onItemClick={setActiveSection} pageTitle={titles[activeSection]}>
      {activeSection === 'dashboard' ? <PdrDashboard /> : <ProfileSection user={user} />}
    </Layout>
  );
}
