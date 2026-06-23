import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import { useTheme } from '../contexts/ThemeContext';
import { Moon, Sun, Bell, LogOut, Menu, X, Volume2 } from 'lucide-react';

interface NavbarProps {
  showAuth?: boolean;
  variant?: 'passenger' | 'driver' | 'admin' | 'public';
}

const SOUNDS = [
  { id: 'beep', label: 'Short Beep' },
  { id: 'horn', label: 'Bus Horn' },
  { id: 'alarm', label: 'Long Alarm' },
];

export default function Navbar({ showAuth = true, variant }: NavbarProps) {
  const { user, logout } = useAuth();
  const { language, toggleLanguage, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [selectedSound, setSelectedSound] = useState(() =>
    localStorage.getItem('safarpk-sound') || 'beep'
  );

  const handleLogout = () => {
    logout();
    navigate('/');
    setProfileOpen(false);
  };

  const handleSoundChange = (id: string) => {
    setSelectedSound(id);
    localStorage.setItem('safarpk-sound', id);
  };

  const effectiveVariant = variant ?? (
    user?.role === 'driver' ? 'driver' :
    user?.role === 'admin' ? 'admin' :
    'passenger'
  );

  const centerLabel =
    effectiveVariant === 'driver' ? (language === 'ur' ? 'ڈرائیور پینل' : 'Driver Panel') :
    effectiveVariant === 'admin' ? (language === 'ur' ? 'ایڈمن کنسول' : 'Admin Console') :
    null;

  const showPassengerNav = effectiveVariant === 'passenger' && !!user;

  const passengerLinks = [
    { to: '/dashboard', label: t('nav.dashboard') },
    { to: '/routes', label: t('nav.findRoutes') },
    { to: '/tracking', label: t('nav.liveTracking') },
  ];

  const linkClass = (path: string, mobile = false) => {
    const active = location.pathname === path;
    const base = mobile
      ? 'block px-4 py-3 rounded-xl font-medium transition-colors'
      : 'text-sm font-medium transition-colors px-3 py-1.5 rounded-lg';
    if (active) return `${base} bg-[#1B4F72] text-white`;
    return mobile
      ? `${base} text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-[#0F172A]`
      : `${base} text-gray-700 dark:text-gray-300 hover:text-[#1B4F72] dark:hover:text-[#2ECC71]`;
  };

  const LanguageToggle = ({ onToggle }: { onToggle?: () => void }) => (
    <button
      onClick={() => { toggleLanguage(); onToggle?.(); }}
      className="px-3 py-1.5 rounded-full bg-gray-100 dark:bg-[#334155] hover:bg-gray-200 dark:hover:bg-[#475569] transition-colors text-sm font-medium w-full md:w-auto"
    >
      <span className={language === 'en' ? 'text-[#1B4F72] dark:text-[#2ECC71]' : 'text-gray-500'}>EN</span>
      {' | '}
      <span className={language === 'ur' ? 'text-[#1B4F72] dark:text-[#2ECC71]' : 'text-gray-500'}>اردو</span>
    </button>
  );

  const userInitials = user?.name
    ? user.name.split(' ').map((n: string) => n[0]).join('').toUpperCase().slice(0, 2)
    : 'U';

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white/90 dark:bg-[#1E293B]/90 backdrop-blur-md shadow-sm z-50 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          <Link to="/" className="flex items-center gap-2 flex-shrink-0">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#1B4F72] to-[#2ECC71] flex items-center justify-center">
              <span className="text-white font-bold text-lg">S</span>
            </div>
            <span className="font-bold text-xl bg-gradient-to-r from-[#1B4F72] to-[#2ECC71] bg-clip-text text-transparent">
              SafarPK
            </span>
          </Link>

          {centerLabel ? (
            <span className="hidden md:block font-semibold text-gray-700 dark:text-gray-200 text-base">
              {centerLabel}
            </span>
          ) : showPassengerNav ? (
            <div className="hidden md:flex items-center gap-4">
              {passengerLinks.map(l => (
                <Link key={l.to} to={l.to} className={linkClass(l.to)}>
                  {l.label}
                </Link>
              ))}
            </div>
          ) : null}

          <div className="flex items-center gap-2">
            <div className="hidden md:block">
              <LanguageToggle />
            </div>

            <button onClick={toggleTheme}
              className="p-2 rounded-full bg-gray-100 dark:bg-[#334155] hover:bg-gray-200 dark:hover:bg-[#475569] transition-colors">
              {theme === 'light'
                ? <Moon className="w-5 h-5 text-gray-700" />
                : <Sun className="w-5 h-5 text-yellow-400" />}
            </button>

            {showPassengerNav && (
              <Link to="/notifications"
                className="hidden md:flex p-2 rounded-full bg-gray-100 dark:bg-[#334155] hover:bg-gray-200 dark:hover:bg-[#475569] transition-colors relative">
                <Bell className="w-5 h-5 text-gray-700 dark:text-gray-300" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
              </Link>
            )}

            {showAuth && !user && (
              <>
                <Link to="/login"
                  className="hidden sm:block px-4 py-2 text-[#1B4F72] dark:text-[#2ECC71] hover:bg-gray-100 dark:hover:bg-[#334155] rounded-lg transition-colors text-sm">
                  {t('nav.login')}
                </Link>
                <Link to="/signup"
                  className="hidden sm:block px-4 py-2 bg-gradient-to-r from-[#1B4F72] to-[#2ECC71] text-white rounded-lg hover:shadow-lg transition-all text-sm">
                  {t('nav.getStarted')}
                </Link>
              </>
            )}

            {user && (
              <div className="relative">
                <button
                  onClick={() => setProfileOpen(o => !o)}
                  className="w-9 h-9 rounded-full bg-gradient-to-br from-[#1B4F72] to-[#2ECC71] flex items-center justify-center text-white font-bold text-sm hover:shadow-lg transition-all"
                >
                  {userInitials}
                </button>

                {profileOpen && (
                  <>
                    <div className="fixed inset-0 z-[60]" onClick={() => setProfileOpen(false)} />
                    <div className="absolute right-0 top-11 z-[70] w-72 bg-white dark:bg-[#1E293B] rounded-2xl shadow-2xl border border-gray-100 dark:border-[#334155] overflow-hidden">
                      <div className="p-4 bg-gradient-to-r from-[#1B4F72] to-[#2ECC71] text-white">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 rounded-full bg-white/25 flex items-center justify-center font-bold text-lg">
                            {userInitials}
                          </div>
                          <div>
                            <div className="font-bold">{user.name}</div>
                            <div className="text-white/75 text-xs">{user.email}</div>
                          </div>
                        </div>
                      </div>
                      <div className="p-4 border-b border-gray-100 dark:border-[#334155]">
                        <div className="flex items-center gap-2 mb-3">
                          <Volume2 className="w-4 h-4 text-[#1B4F72] dark:text-[#2ECC71]" />
                          <span className="text-sm font-semibold text-gray-700 dark:text-gray-200">
                            {language === 'ur' ? 'اطلاع کی آواز' : 'Notification Sound'}
                          </span>
                        </div>
                        <div className="space-y-1.5">
                          {SOUNDS.map(s => (
                            <button
                              key={s.id}
                              onClick={() => handleSoundChange(s.id)}
                              className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-sm transition-all ${
                                selectedSound === s.id
                                  ? 'bg-[#1B4F72] text-white'
                                  : 'bg-gray-50 dark:bg-[#0F172A] text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-[#334155]'
                              }`}
                            >
                              <span>{s.label}</span>
                              {selectedSound === s.id && <span className="text-xs">✓</span>}
                            </button>
                          ))}
                        </div>
                      </div>
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 px-4 py-3 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors text-sm font-medium"
                      >
                        <LogOut className="w-4 h-4" />
                        {language === 'ur' ? 'لاگ آؤٹ' : 'Sign Out'}
                      </button>
                    </div>
                  </>
                )}
              </div>
            )}

            {(showPassengerNav || (!user && showAuth)) && (
              <button onClick={() => setMobileOpen(o => !o)}
                className="md:hidden p-2 rounded-lg bg-gray-100 dark:bg-[#334155] hover:bg-gray-200 dark:hover:bg-[#475569] transition-colors">
                {mobileOpen ? <X className="w-5 h-5 text-gray-700 dark:text-gray-300" /> : <Menu className="w-5 h-5 text-gray-700 dark:text-gray-300" />}
              </button>
            )}
          </div>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-gray-200 dark:border-[#334155] bg-white dark:bg-[#1E293B] px-4 py-3 space-y-2 shadow-lg">
          <div className="pb-2">
            <LanguageToggle onToggle={() => setMobileOpen(false)} />
          </div>
          {showPassengerNav && (
            <Link to="/notifications"
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-2 px-4 py-3 rounded-xl text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-[#0F172A] font-medium transition-colors">
              <Bell className="w-4 h-4" />
              {t('dashboard.notifications')}
              <span className="ml-auto w-2 h-2 bg-red-500 rounded-full" />
            </Link>
          )}
          {!user && showAuth && (
            <>
              <Link to="/login" onClick={() => setMobileOpen(false)}
                className="block w-full px-4 py-3 rounded-xl text-[#1B4F72] dark:text-[#2ECC71] font-medium hover:bg-gray-100 dark:hover:bg-[#0F172A] transition-colors text-center">
                {t('nav.login')}
              </Link>
              <Link to="/signup" onClick={() => setMobileOpen(false)}
                className="block w-full px-4 py-3 rounded-xl bg-gradient-to-r from-[#1B4F72] to-[#2ECC71] text-white font-medium text-center">
                {t('nav.getStarted')}
              </Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
}

export function MobileTabBar() {
  const location = useLocation();
  const { user } = useAuth();
  if (!user) return null;
  const tabs = [
    { to: '/dashboard', label: 'Dashboard' },
    { to: '/routes', label: 'Routes' },
    { to: '/tracking', label: 'Live' },
  ];
  return (
    <div className="md:hidden fixed top-16 left-0 right-0 z-[45] px-3 pt-1">
      <div className="bg-white/90 dark:bg-[#1E293B]/90 backdrop-blur-md rounded-full px-2 py-1.5 flex items-center justify-around shadow-md border border-gray-200 dark:border-[#334155]/50">
        {tabs.map(tab => (
          <Link key={tab.to} to={tab.to}
            className={`flex-1 text-center py-2 px-3 rounded-full text-sm font-medium transition-all ${
              location.pathname === tab.to
                ? 'bg-[#1B4F72] text-white'
                : 'text-gray-500 dark:text-gray-400 hover:text-[#1B4F72] dark:hover:text-white'
            }`}>
            {tab.label}
          </Link>
        ))}
      </div>
    </div>
  );
}