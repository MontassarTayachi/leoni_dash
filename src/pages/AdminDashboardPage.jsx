import React, { useEffect, useMemo, useState } from 'react';
import { createUserApi, deleteUserApi, getUserByIdApi, getUsersApi, updateUserApi } from '../lib/api';
import { useAuth } from '../context/AuthContext';
import Layout, { HomeIcon, UsersIcon } from '../components/Layout';
import PdrDashboard from '../components/PdrDashboard';

// â”€â”€ Constants â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const INIT_CREATE = { name: '', email: '', password: '', role: 'user' };
const INIT_EDIT   = { name: '', email: '', role: 'user', isActive: true, password: '' };

function fmtDate(v) {
  if (!v) return 'â€”';
  const d = new Date(v);
  return Number.isNaN(d.getTime()) ? 'â€”' : d.toLocaleDateString('fr-FR');
}

// â”€â”€ Shared Tailwind helpers â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const cardStyle  = { background: '#ffffff', border: '1px solid #e2e8f0', boxShadow: '0 4px 16px rgba(15,23,42,0.05)' };
const inputStyle = { background: '#ffffff', border: '1px solid #cbd5e1' };
const inputCls   = 'w-full rounded-xl px-4 py-2.5 text-sm text-slate-950 outline-none transition-all placeholder:text-slate-400';
const onFocusI   = (e) => { e.currentTarget.style.border = '1px solid rgba(96,165,250,0.8)'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(96,165,250,0.15)'; };
const onBlurI    = (e) => { e.currentTarget.style.border = '1px solid #cbd5e1'; e.currentTarget.style.boxShadow = 'none'; };

function RoleBadge({ role }) {
  const s = role === 'admin'
    ? { background: 'rgba(251,191,36,0.15)', border: '1px solid rgba(251,191,36,0.35)', color: '#fde68a' }
    : { background: 'rgba(59,130,246,0.15)',  border: '1px solid rgba(59,130,246,0.35)',  color: '#93c5fd' };
  return (
    <span className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize" style={s}>
      {role}
    </span>
  );
}

function StatusBadge({ isActive }) {
  const s = isActive === false
    ? { background: 'rgba(239,68,68,0.12)', border: '1px solid rgba(239,68,68,0.3)', color: '#fca5a5' }
    : { background: 'rgba(34,197,94,0.12)',  border: '1px solid rgba(34,197,94,0.3)',  color: '#86efac' };
  return (
    <span className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold" style={s}>
      {isActive === false ? 'inactif' : 'actif'}
    </span>
  );
}

function Btn({ onClick, disabled, title, variant = 'default', loading, children }) {
  const variants = {
    primary:   { background: 'linear-gradient(135deg,#1e3a8a,#1e40af)', boxShadow: '0 4px 14px rgba(30,64,175,0.24)', color: '#fff' },
    secondary: { background: '#eff6ff', border: '1px solid #bfdbfe', color: '#1e40af' },
    danger:    { background: 'rgba(239,68,68,0.12)',   border: '1px solid rgba(239,68,68,0.3)',   color: '#fca5a5' },
    default:   { background: '#eff6ff', border: '1px solid #dbeafe', color: '#1e40af' },
  };
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled || loading}
      title={title}
      className="rounded-xl px-3 py-1.5 text-xs font-semibold transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed hover:brightness-125"
      style={variants[variant]}
    >
      {loading ? '...' : children}
    </button>
  );
}

// â”€â”€ Modal â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
function UserModal({ mode, form, onChange, onSubmit, onClose, submitting, error }) {
  const isCreate = mode === 'create';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(15,23,42,0.42)', backdropFilter: 'blur(8px)' }}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="w-full max-w-md rounded-2xl p-6 shadow-2xl"
        style={{ background: '#ffffff', border: '1px solid #dbeafe', boxShadow: '0 24px 56px rgba(15,23,42,0.20)' }}
      >
        <div className="flex items-center justify-between mb-5">
          <p className="text-base font-bold text-slate-950" style={{ fontFamily: 'var(--font-display)' }}>
            {isCreate ? 'Ajouter un utilisateur' : 'Modifier l\'utilisateur'}
          </p>
          <button
            type="button"
            onClick={onClose}
            disabled={submitting}
            className="text-blue-400 hover:text-white transition-colors p-1 rounded-lg hover:bg-white/10"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form onSubmit={onSubmit} className="space-y-3">
          <div>
            <label className="block text-xs font-medium text-blue-300 mb-1">Nom</label>
            <input className={inputCls} style={inputStyle} type="text" value={form.name}
              onChange={(e) => onChange('name', e.target.value)} required
              onFocus={onFocusI} onBlur={onBlurI} placeholder="Nom complet" />
          </div>
          <div>
            <label className="block text-xs font-medium text-blue-300 mb-1">Email</label>
            <input className={inputCls} style={inputStyle} type="email" value={form.email}
              onChange={(e) => onChange('email', e.target.value)} required
              onFocus={onFocusI} onBlur={onBlurI} placeholder="email@exemple.com" />
          </div>
          <div>
            <label className="block text-xs font-medium text-blue-300 mb-1">
              Mot de passe {!isCreate && <span className="text-blue-500">(laisser vide = inchangÃ©)</span>}
            </label>
            <input className={inputCls} style={inputStyle} type="password" value={form.password}
              onChange={(e) => onChange('password', e.target.value)}
              required={isCreate} minLength={isCreate ? 6 : undefined}
              onFocus={onFocusI} onBlur={onBlurI} placeholder={isCreate ? 'Min. 6 caractÃ¨res' : 'â€¢â€¢â€¢â€¢â€¢â€¢â€¢â€¢'} />
          </div>
          <div>
            <label className="block text-xs font-medium text-blue-300 mb-1">RÃ´le</label>
            <select
              className={inputCls} style={inputStyle}
              value={form.role} onChange={(e) => onChange('role', e.target.value)}
            >
              <option value="user">user</option>
              <option value="admin">admin</option>
            </select>
          </div>
          {!isCreate && (
            <label className="flex items-center gap-3 cursor-pointer">
              <div
                onClick={() => onChange('isActive', !form.isActive)}
                className={[
                  'relative w-10 h-5 rounded-full transition-all duration-200 cursor-pointer',
                  form.isActive ? 'bg-blue-500' : 'bg-white/20',
                ].join(' ')}
              >
                <span className={['absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-all duration-200', form.isActive ? 'left-5' : 'left-0.5'].join(' ')} />
              </div>
              <span className="text-sm text-blue-200">Compte actif</span>
            </label>
          )}

          {error ? (
            <div className="rounded-xl px-4 py-2.5 text-sm" style={{ background: 'rgba(239,68,68,0.12)', border: '1px solid rgba(239,68,68,0.3)', color: '#fca5a5' }}>
              {error}
            </div>
          ) : null}

          <div className="flex justify-end gap-2 pt-1">
            <Btn variant="secondary" onClick={onClose} disabled={submitting}>Annuler</Btn>
            <button
              type="submit"
              disabled={submitting}
              className="rounded-xl px-4 py-2 text-sm font-semibold text-white transition-all disabled:opacity-60"
              style={{ background: 'linear-gradient(135deg,#1e3a8a,#1e40af)', boxShadow: '0 4px 14px rgba(30,64,175,0.24)' }}
            >
              {submitting ? 'Enregistrement...' : isCreate ? 'Ajouter' : 'Enregistrer'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// â”€â”€ Users section â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
function UsersSection({ token, currentUser }) {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [tableErr, setTableErr] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState('create');
  const [selectedId, setSelectedId] = useState(null);
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [busyId, setBusyId] = useState('');
  const [detailId, setDetailId] = useState('');
  const [detailData, setDetailData] = useState(null);
  const [createForm, setCreateForm] = useState(INIT_CREATE);
  const [editForm, setEditForm] = useState(INIT_EDIT);

  const sorted = useMemo(
    () => [...users].sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0)),
    [users],
  );

  async function loadUsers() {
    setLoading(true);
    setTableErr('');
    try {
      const list = await getUsersApi(token);
      setUsers(Array.isArray(list) ? list : []);
    } catch (err) {
      setTableErr(err.message || 'Erreur de chargement.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { loadUsers(); }, [token]);

  function openCreate() { setModalMode('create'); setSelectedId(null); setCreateForm(INIT_CREATE); setFormError(''); setModalOpen(true); }

  function openEdit(item) {
    setModalMode('edit');
    setSelectedId(item._id);
    setEditForm({ name: item.name || '', email: item.email || '', role: item.role || 'user', isActive: item.isActive ?? true, password: '' });
    setFormError('');
    setModalOpen(true);
  }

  function closeModal() { if (!submitting) setModalOpen(false); }

  const form = modalMode === 'create' ? createForm : editForm;
  function handleFormChange(key, val) {
    if (modalMode === 'create') setCreateForm((p) => ({ ...p, [key]: val }));
    else setEditForm((p) => ({ ...p, [key]: val }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setFormError('');
    setSubmitting(true);
    try {
      if (modalMode === 'create') {
        await createUserApi(token, createForm);
      } else {
        const payload = { name: editForm.name, email: editForm.email, role: editForm.role, isActive: Boolean(editForm.isActive) };
        if (editForm.password.trim()) payload.password = editForm.password.trim();
        await updateUserApi(token, selectedId, payload);
      }
      setModalOpen(false);
      await loadUsers();
    } catch (err) {
      setFormError(err.message || 'OpÃ©ration impossible.');
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDelete(item) {
    if (item._id === currentUser?._id) return;
    if (!window.confirm(`Supprimer le compte de ${item.name} ?`)) return;
    setTableErr('');
    setBusyId(item._id);
    try { await deleteUserApi(token, item._id); await loadUsers(); }
    catch (err) { setTableErr(err.message || 'Suppression impossible.'); }
    finally { setBusyId(''); }
  }

  async function handleDetail(item) {
    setDetailData(null);
    setDetailId(item._id);
    try { const d = await getUserByIdApi(token, item._id); setDetailData(d); }
    catch { /* silent */ }
    finally { setDetailId(''); }
  }

  return (
    <div>
      {/* Section header */}
      <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
        <div>
          <p className="text-lg font-bold text-slate-950" style={{ fontFamily: 'var(--font-display)' }}>Gestion des utilisateurs</p>
          <p className="text-sm text-blue-300 mt-0.5">{sorted.length} utilisateur{sorted.length !== 1 ? 's' : ''} enregistrÃ©{sorted.length !== 1 ? 's' : ''}</p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:brightness-110"
          style={{ background: 'linear-gradient(135deg,#1e3a8a,#1e40af)', boxShadow: '0 4px 14px rgba(30,64,175,0.24)' }}
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
          Ajouter un utilisateur
        </button>
      </div>

      {/* Errors */}
      {tableErr ? (
        <div className="mb-4 flex items-center gap-2 rounded-xl px-4 py-3 text-sm" style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.25)', color: '#fca5a5' }}>
          <svg className="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" /></svg>
          {tableErr}
        </div>
      ) : null}

      {/* Detail preview */}
      {detailData ? (
        <div className="mb-4 flex items-start justify-between gap-4 rounded-xl px-4 py-3" style={{ background: 'rgba(59,130,246,0.08)', border: '1px solid rgba(59,130,246,0.25)' }}>
          <div className="text-sm text-blue-200">
            <span className="font-semibold text-slate-950">{detailData.name}</span> Â· {detailData.email} Â·{' '}
            <RoleBadge role={detailData.role} /> Â· <StatusBadge isActive={detailData.isActive} />
          </div>
          <button type="button" onClick={() => setDetailData(null)} className="text-blue-400 hover:text-white transition-colors text-xs">âœ•</button>
        </div>
      ) : null}

      {/* Table */}
      <div className="rounded-2xl overflow-hidden" style={cardStyle}>
        {loading ? (
          <div className="flex items-center justify-center h-40 text-blue-300 text-sm gap-2">
            <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4l3-3-3-3v4A10 10 0 002 12h2z" /></svg>
            Chargement...
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px]">
              <thead>
                <tr style={{ borderBottom: '1px solid #e2e8f0', background: '#eff6ff' }}>
                  {['Nom', 'Email', 'RÃ´le', 'Statut', 'CrÃ©Ã© le', 'Actions'].map((h) => (
                    <th key={h} className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-blue-400" style={{ fontFamily: 'var(--font-display)' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {sorted.map((item) => {
                  const isSelf = item._id === currentUser?._id;
                  const isBusy = busyId === item._id;
                  return (
                    <tr key={item._id} className="transition-colors duration-150" style={{ borderBottom: '1px solid #f1f5f9' }}
                      onMouseEnter={(e) => { e.currentTarget.style.background = '#eff6ff'; }}
                      onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; }}>
                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0"
                            style={{ background: 'linear-gradient(135deg,#3b82f6,#1d4ed8)' }}>
                            {item.name?.[0]?.toUpperCase() ?? '?'}
                          </div>
                          <span className="text-sm font-medium text-slate-950">{item.name}</span>
                          {isSelf ? <span className="text-xs text-blue-400">(vous)</span> : null}
                        </div>
                      </td>
                      <td className="px-4 py-3.5 text-sm text-blue-200">{item.email}</td>
                      <td className="px-4 py-3.5"><RoleBadge role={item.role} /></td>
                      <td className="px-4 py-3.5"><StatusBadge isActive={item.isActive} /></td>
                      <td className="px-4 py-3.5 text-sm text-blue-300">{fmtDate(item.createdAt)}</td>
                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-2 flex-wrap">
                          <Btn onClick={() => handleDetail(item)} loading={detailId === item._id} disabled={isBusy}>Voir</Btn>
                          <Btn variant="default" onClick={() => openEdit(item)} disabled={isBusy}>Modifier</Btn>
                          <Btn
                            variant="danger"
                            onClick={() => handleDelete(item)}
                            disabled={isSelf || isBusy}
                            title={isSelf ? 'Vous ne pouvez pas supprimer votre propre compte' : undefined}
                            loading={isBusy}
                          >
                            Supprimer
                          </Btn>
                        </div>
                      </td>
                    </tr>
                  );
                })}
                {sorted.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-4 py-12 text-center text-blue-300 text-sm">Aucun utilisateur trouvÃ©.</td>
                  </tr>
                ) : null}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {modalOpen ? (
        <UserModal
          mode={modalMode}
          form={form}
          onChange={handleFormChange}
          onSubmit={handleSubmit}
          onClose={closeModal}
          submitting={submitting}
          error={formError}
        />
      ) : null}
    </div>
  );
}

// â”€â”€ Page â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
export default function AdminDashboardPage() {
  const { user, token } = useAuth();
  const [activeSection, setActiveSection] = useState('dashboard');

  const navItems = [
    { id: 'dashboard', label: 'Dashboard PDR', icon: HomeIcon },
    { id: 'users',     label: 'Utilisateurs',  icon: UsersIcon },
  ];

  const titles = {
    dashboard: 'Dashboard PDR',
    users: 'Gestion des utilisateurs',
  };

  return (
    <Layout
      navItems={navItems}
      activeItem={activeSection}
      onItemClick={setActiveSection}
      pageTitle={titles[activeSection]}
    >
      {activeSection === 'dashboard' ? (
        <PdrDashboard />
      ) : (
        <UsersSection token={token} currentUser={user} />
      )}
    </Layout>
  );
}
