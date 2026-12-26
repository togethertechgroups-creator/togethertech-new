import React, { useState, useEffect } from 'react';
import { Link, Outlet, useNavigate, useLocation } from 'react-router-dom';

export default function Layout({ settings, toast }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Live clock state
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Close mobile drawer on route navigation
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const timeStr = now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true });
  const dateStr = now.toLocaleDateString('en-IN', { weekday: 'short', day: '2-digit', month: 'short', year: 'numeric' });

  const navItems = [
    { name: 'Dashboard', icon: 'dashboard', path: '/dashboard' },
    { name: 'Customers', icon: 'group', path: '/customers' },
    { name: 'Quotations', icon: 'request_quote', path: '/quotations' },
    { name: 'Invoices', icon: 'receipt', path: '/invoices' },
    { name: 'Settings', icon: 'settings', path: '/settings' },
  ];

  const sidebarContent = (
    <>
      {/* Brand Logo */}
      <div className="flex items-center justify-between gap-sm mb-xl px-xs py-sm border-b border-outline-variant/30">
        <div className="flex items-center gap-sm min-w-0">
          <img
            src="/logo.webp"
            alt="Logo"
            className="w-9 h-9 object-contain shrink-0"
            style={{ maxWidth: '36px', maxHeight: '36px' }}
          />
          <div className="min-w-0">
            <h1 className="font-neogen text-lg font-bold text-primary dark:text-white leading-tight truncate">
              {settings?.businessName || 'Together Tech'}
            </h1>
            <span className="text-xs text-on-surface-variant font-label-caps font-bold uppercase tracking-widest">Billing</span>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setMobileMenuOpen(false)}
          className="md:hidden p-xs rounded-full text-on-surface-variant hover:bg-surface-container cursor-pointer"
          aria-label="Close navigation menu"
        >
          <span className="material-symbols-outlined">close</span>
        </button>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 space-y-xs">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path || location.pathname.startsWith(item.path + '/');
          return (
            <Link
              key={item.name}
              to={item.path}
              className={`flex items-center gap-md py-sm px-md rounded-full transition-all duration-150 ${
                isActive
                  ? 'bg-secondary text-white shadow-md'
                  : 'text-on-surface-variant dark:text-on-primary-fixed-variant hover:bg-surface-container-high dark:hover:bg-primary-container'
              }`}
            >
              <span className="material-symbols-outlined">{item.icon}</span>
              <span className="font-label-caps text-label-caps">{item.name}</span>
            </Link>
          );
        })}
      </nav>

      {/* Footer Actions */}
      <div className="mt-auto pt-md border-t border-outline-variant/30 space-y-1">
        <button
          onClick={() => {
            setMobileMenuOpen(false);
            navigate('/invoices/create');
          }}
          className="w-full mb-md flex items-center justify-center gap-sm bg-secondary text-on-secondary px-md py-md rounded-full font-bold hover:brightness-110 active:scale-[0.98] transition-all shadow-md cursor-pointer"
        >
          <span className="material-symbols-outlined text-sm">add</span>
          <span className="font-label-caps text-label-caps">New Invoice</span>
        </button>

        <button
          onClick={() => {
            localStorage.removeItem('finops_authenticated');
            localStorage.removeItem('finops_user');
            navigate('/login');
          }}
          className="w-full flex items-center gap-md py-sm px-md rounded-full text-on-surface-variant dark:text-on-primary-fixed-variant hover:bg-surface-container-high dark:hover:bg-primary-container text-error cursor-pointer"
        >
          <span className="material-symbols-outlined">logout</span>
          <span className="font-label-caps text-label-caps">Sign Out</span>
        </button>
      </div>
    </>
  );

  return (
    <div className="flex h-screen overflow-hidden bg-background text-on-background dark:bg-primary dark:text-on-primary">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex w-64 bg-surface-container-lowest dark:bg-surface-container-low border-r border-outline-variant dark:border-outline flex-col p-md h-full shrink-0">
        {sidebarContent}
      </aside>

      {/* Mobile Slide-Over Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="relative z-10 w-72 max-w-[82vw] bg-surface-container-lowest dark:bg-surface-container-low border-r border-outline-variant flex flex-col p-md h-full shadow-2xl">
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content Pane */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* TopNavBar */}
        <header className="bg-surface-container-lowest dark:bg-surface-container-low border-b border-outline-variant dark:border-outline flex justify-between items-center gap-md w-full px-md md:px-lg py-sm h-16 shrink-0 z-30">
          <div className="flex items-center gap-sm flex-1 min-w-0 max-w-md">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="md:hidden p-xs rounded-lg border border-outline-variant bg-white text-primary hover:bg-surface-container cursor-pointer shrink-0"
              aria-label="Open menu"
            >
              <span className="material-symbols-outlined">menu</span>
            </button>
            <div className="relative w-full group min-w-0">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant">search</span>
              <input
                type="text"
                placeholder="Search invoices, quotes, clients..."
                className="w-full bg-surface-container-low dark:bg-surface border-none rounded-lg pl-10 pr-md py-sm font-body-sm text-body-sm focus:ring-2 focus:ring-secondary/20 transition-all outline-none"
              />
            </div>
          </div>

          {/* Live Clock */}
          <div className="hidden sm:flex items-center gap-sm bg-gradient-to-r from-secondary to-primary px-lg py-sm rounded-2xl shadow-md min-w-[160px] shrink-0">
            <div className="text-right">
              <p className="font-extrabold text-white text-lg leading-none tracking-tight font-data-mono">{timeStr}</p>
              <p className="text-white/70 text-[10px] font-semibold mt-[2px] tracking-wide">{dateStr}</p>
            </div>
            <div className="w-px h-8 bg-white/20 mx-xs"></div>
            <span className="material-symbols-outlined text-white/80 text-2xl">calendar_today</span>
          </div>
        </header>

        {/* Content Canvas */}
        <main className="flex-1 overflow-y-auto relative bg-surface dark:bg-primary">
          <Outlet />
        </main>
      </div>

      {/* Global Toast Notification */}
      {toast && (
        <div className="fixed bottom-md right-md left-md sm:left-auto bg-primary-container border border-outline dark:border-outline-variant text-white px-lg py-md rounded-xl shadow-2xl flex items-center gap-md z-50">
          <span className="material-symbols-outlined text-green-400 shrink-0">check_circle</span>
          <span className="font-body-md text-xs sm:text-sm">{toast}</span>
        </div>
      )}
    </div>
  );
}
