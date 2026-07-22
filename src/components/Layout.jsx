import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';

// ─── Icon primitives ────────────────────────────────────────────────────────
function SvgIcon({ d, d2, className }) {
  return (
    <svg
      className={className ?? 'w-5 h-5'}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.5}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d={d} />
      {d2 ? <path strokeLinecap="round" strokeLinejoin="round" d={d2} /> : null}
    </svg>
  );
}

export function HomeIcon({ className }) {
  return (
    <SvgIcon
      className={className}
      d="M7.5 14.25v2.25m3-4.5v4.5m3-6.75v6.75m3-9v9M6 20.25h12A2.25 2.25 0 0020.25 18V6A2.25 2.25 0 0018 3.75H6A2.25 2.25 0 003.75 6v12A2.25 2.25 0 006 20.25z"
    />
  );
}

export function UsersIcon({ className }) {
  return (
    <SvgIcon
      className={className}
      d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z"
    />
  );
}

export function UserCircleIcon({ className }) {
  return (
    <SvgIcon
      className={className}
      d="M17.982 18.725A7.488 7.488 0 0012 15.75a7.488 7.488 0 00-5.982 2.975m11.963 0a9 9 0 10-11.963 0m11.963 0A8.966 8.966 0 0112 21a8.966 8.966 0 01-5.982-2.275M15 9.75a3 3 0 11-6 0 3 3 0 016 0z"
    />
  );
}

function BellIcon({ className }) {
  return (
    <SvgIcon
      className={className}
      d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0"
    />
  );
}

function SearchIcon({ className }) {
  return (
    <SvgIcon
      className={className}
      d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
    />
  );
}

function MenuIcon({ className }) {
  return (
    <SvgIcon
      className={className}
      d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
    />
  );
}

function ChevronLeftIcon({ className }) {
  return <SvgIcon className={className} d="M15.75 19.5L8.25 12l7.5-7.5" />;
}

function ChevronRightIcon({ className }) {
  return <SvgIcon className={className} d="M8.25 4.5l7.5 7.5-7.5 7.5" />;
}

function LogoutIcon({ className }) {
  return (
    <SvgIcon
      className={className}
      d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15M12 9l-3 3m0 0l3 3m-3-3h12.75"
    />
  );
}

// ─── Layout ─────────────────────────────────────────────────────────────────
export default function Layout({
  children,
  navItems = [],
  activeItem,
  onItemClick,
  pageTitle = 'Dashboard',
}) {
  const { user, logout } = useAuth();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const initial = user?.name?.[0]?.toUpperCase() ?? 'U';

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">
      {/* Mobile overlay */}
      {mobileOpen ? (
        <div
          className="fixed inset-0 z-20 bg-blue-950/40 backdrop-blur-sm lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      ) : null}

      {/* ── Sidebar ─────────────────────────────────────────── */}
      <aside
        style={{
          background: 'linear-gradient(180deg, #1e3a8a 0%, #1e40af 100%)',
          width: collapsed ? '4rem' : '16rem',
          transform: mobileOpen ? 'translateX(0)' : undefined,
        }}
        className={[
          'fixed inset-y-0 left-0 z-30',
          'lg:static lg:translate-x-0',
          !mobileOpen ? '-translate-x-full lg:translate-x-0' : '',
          'flex flex-col',
          'border-r border-blue-950/20 shadow-xl shadow-blue-950/10',
          'transition-all duration-300 ease-in-out',
        ].join(' ')}
      >
        {/* Logo */}
        <div
          className={[
            'flex items-center gap-3 border-b border-white/15 px-4 py-5',
            collapsed ? 'justify-center px-0' : '',
          ].join(' ')}
        >
          <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl bg-white/20 shadow-inner">
            <svg
              className="h-5 w-5 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z"
              />
            </svg>
          </div>
          {!collapsed ? (
            <div>
              <div className="text-sm font-bold tracking-widest text-white">LEONI</div>
              <div className="text-xs text-blue-200">PDR Control</div>
            </div>
          ) : null}
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto px-2 py-4 space-y-1">
          {navItems.map((item) => {
            const NavIcon = item.icon;
            const isActive = item.id === activeItem;
            return (
              <button
                key={item.id}
                type="button"
                title={collapsed ? item.label : undefined}
                onClick={() => {
                  onItemClick?.(item.id);
                  setMobileOpen(false);
                }}
                className={[
                  'w-full flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium',
                  'transition-all duration-200',
                  collapsed ? 'justify-center' : '',
                  isActive
                    ? 'bg-blue-700 text-white shadow-md shadow-blue-950/20'
                    : 'text-blue-100 hover:bg-blue-800 hover:text-white',
                ].join(' ')}
              >
                <NavIcon className="h-5 w-5 flex-shrink-0" />
                {!collapsed ? <span>{item.label}</span> : null}
              </button>
            );
          })}
        </nav>

        {/* User info + Logout */}
        <div className="space-y-1 border-t border-white/15 px-2 py-4">
          {!collapsed ? (
            <div className="flex items-center gap-3 rounded-xl px-3 py-2">
              <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-400 to-blue-600 text-sm font-bold text-white">
                {initial}
              </div>
              <div className="min-w-0 flex-1">
                <div className="truncate text-sm font-medium text-white">{user?.name}</div>
                <div className="truncate text-xs capitalize text-blue-300">{user?.role}</div>
              </div>
            </div>
          ) : null}
          <button
            type="button"
            onClick={logout}
            title={collapsed ? 'Se déconnecter' : undefined}
            className={[
              'w-full flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium',
              'text-blue-100 hover:bg-blue-800 hover:text-white transition-all duration-200',
              collapsed ? 'justify-center' : '',
            ].join(' ')}
          >
            <LogoutIcon className="h-5 w-5 flex-shrink-0" />
            {!collapsed ? <span>Se déconnecter</span> : null}
          </button>
        </div>
      </aside>

      {/* ── Main content ───────────────────────────────────── */}
      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        {/* Topbar */}
        <header
          className="flex shrink-0 items-center gap-3 border-b border-slate-200 bg-blue-900 px-4 py-3 text-white shadow-sm md:px-6 md:py-4"
        >
          {/* Mobile hamburger */}
          <button
            type="button"
            className="rounded-xl p-2 text-blue-200 transition-all hover:bg-blue-800 hover:text-white lg:hidden"
            onClick={() => setMobileOpen(true)}
          >
            <MenuIcon className="h-5 w-5" />
          </button>

          {/* Desktop collapse toggle */}
          <button
            type="button"
            className="hidden rounded-xl p-2 text-blue-200 transition-all duration-200 hover:bg-blue-800 hover:text-white lg:flex"
            onClick={() => setCollapsed((c) => !c)}
          >
            {collapsed ? (
              <ChevronRightIcon className="h-4 w-4" />
            ) : (
              <ChevronLeftIcon className="h-4 w-4" />
            )}
          </button>

          {/* Page title — uses p to avoid conflict with global h1 CSS */}
          <p className="min-w-0 flex-1 truncate text-base font-semibold text-white md:text-lg" style={{ fontFamily: 'var(--font-display)', letterSpacing: '0.01em', margin: 0 }}>
            {pageTitle}
          </p>

          {/* Search */}
          <div className="hidden items-center gap-2 rounded-xl border border-blue-700 bg-blue-800 px-3 py-2 transition-all focus-within:border-blue-300 focus-within:ring-1 focus-within:ring-blue-300/50 md:flex">
            <SearchIcon className="h-4 w-4 flex-shrink-0 text-blue-200" />
            <input
              type="text"
              placeholder="Rechercher..."
              className="w-36 bg-transparent text-sm text-white outline-none placeholder:text-blue-300"
            />
          </div>

          {/* Notifications */}
          <button
            type="button"
            className="relative rounded-xl p-2 text-blue-200 transition-all duration-200 hover:bg-blue-800 hover:text-white"
          >
            <BellIcon className="h-5 w-5" />
            <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-blue-300 ring-2 ring-blue-900" />
          </button>

          {/* Avatar */}
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-blue-400 to-blue-600 text-sm font-bold text-white select-none">
              {initial}
            </div>
            <span className="hidden text-sm font-medium text-blue-100 md:block">{user?.name}</span>
          </div>
        </header>

        {/* Scrollable content */}
        <main className="flex-1 overflow-auto bg-slate-50">
          <div className="min-h-full p-4 md:p-6">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
