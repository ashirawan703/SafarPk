import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage, URDU_FONT } from '../contexts/LanguageContext';
import { toast } from 'sonner';
import { Bus, Mail, Lock, Eye, EyeOff, X } from 'lucide-react';

const urduFont = { fontFamily: URDU_FONT };

export default function LoginPage() {
  const { login } = useAuth();
  const { t, language } = useLanguage();
  const isUrdu = language === 'ur';
  const [showDriverForm, setShowDriverForm] = useState(false);
  const [driverForm, setDriverForm] = useState({ name: '', phone: '', license: '', route: '' });
  const [driverSubmitted, setDriverSubmitted] = useState(false);
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await login(email, password);
      toast.success('Login successful!');
      navigate('/dashboard');
    } catch (error) {
      toast.error('Invalid email or password');
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = async (role: string) => {
    const demoAccounts: Record<string, { email: string; password: string }> = {
      passenger: { email: 'passenger@demo.com', password: 'demo123' },
      driver: { email: 'driver@demo.com', password: 'demo123' },
      admin: { email: 'admin@demo.com', password: 'demo123' },
    };

    setLoading(true);
    try {
      await login(demoAccounts[role].email, demoAccounts[role].password);
      toast.success(`Logged in as ${role}`);
      if (role === 'admin') navigate('/admin');
      else if (role === 'driver') navigate('/driver');
      else navigate('/dashboard');
    } catch (error) {
      toast.error('Demo login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F4F6F7] dark:bg-[#0F172A] flex transition-colors duration-300">
      {/* Left Side - Branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-[#1B4F72] to-[#2ECC71] p-12 flex-col justify-center items-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-40 h-40 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-60 h-60 bg-[#F39C12] rounded-full blur-3xl"></div>
        </div>
        
        <div className="relative z-10 text-center">
          <div className="w-24 h-24 rounded-3xl bg-white/10 backdrop-blur-sm flex items-center justify-center mx-auto mb-6 border border-white/20">
            <Bus className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-5xl font-bold text-white mb-4">SafarPK</h1>
          <p className="text-white/90 text-lg mb-8 max-w-md" style={isUrdu ? urduFont : {}}>
            {t('login.rightTagline')}
          </p>

          <div className="space-y-3 text-left max-w-sm mx-auto">
            {(['login.feature1', 'login.feature2', 'login.feature3', 'login.feature4'] as const).map((key) => (
              <div key={key} className="flex items-center gap-3 text-white/90">
                <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-sm">✓</span>
                </div>
                <span style={isUrdu ? urduFont : {}}>{t(key)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          <div className="bg-white dark:bg-[#1E293B] rounded-2xl shadow-xl p-8 transition-colors duration-300">
            <div className="text-center mb-8">
              <Link to="/" className="inline-flex items-center gap-2 mb-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#1B4F72] to-[#2ECC71] flex items-center justify-center">
                  <span className="text-white font-bold text-lg">S</span>
                </div>
                <span className="font-bold text-2xl bg-gradient-to-r from-[#1B4F72] to-[#2ECC71] bg-clip-text text-transparent">
                  SafarPK
                </span>
              </Link>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                {t('login.welcome')}
              </h2>
              <p className="text-gray-600 dark:text-gray-400">{t('login.signIn')}</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {t('login.email')}
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 dark:border-[#334155] bg-white dark:bg-[#0F172A] text-gray-900 dark:text-white focus:ring-2 focus:ring-[#2ECC71] focus:border-transparent transition-colors"
                    placeholder="your@email.com"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {t('login.password')}
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-11 pr-12 py-3 rounded-xl border border-gray-200 dark:border-[#334155] bg-white dark:bg-[#0F172A] text-gray-900 dark:text-white focus:ring-2 focus:ring-[#2ECC71] focus:border-transparent transition-colors"
                    placeholder="••••••••"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div></div>
                <Link
                  to="/forgot-password"
                  className="text-sm text-[#1B4F72] dark:text-[#2ECC71] hover:underline"
                >
                  {t('login.forgot')}
                </Link>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-gradient-to-r from-[#1B4F72] to-[#2ECC71] text-white rounded-xl font-semibold hover:shadow-lg transition-all disabled:opacity-50"
              >
                {loading ? 'Signing in...' : t('login.signIn')}
              </button>
            </form>

            {/* Demo Login */}
            <div className="mt-6">
              <p className="text-sm text-gray-600 dark:text-gray-400 text-center mb-3" style={isUrdu ? urduFont : {}}>
                {t('login.demoLogin')}
              </p>
              <div className="grid grid-cols-2 gap-2">
                {([
                  { role: 'passenger', labelKey: 'login.rolePassenger' },
                  { role: 'admin', labelKey: 'login.roleAdmin' },
                ] as const).map(({ role, labelKey }) => (
                  <button
                    key={role}
                    onClick={() => handleDemoLogin(role)}
                    className="px-3 py-2 text-sm bg-gray-100 dark:bg-[#334155] hover:bg-gray-200 dark:hover:bg-[#475569] rounded-lg transition-colors"
                    style={isUrdu ? urduFont : {}}
                  >
                    {t(labelKey)}
                  </button>
                ))}
              </div>

              {/* Driver access link */}
              <div className="mt-4 text-center">
                <span className="text-xs text-gray-500 dark:text-gray-400" style={isUrdu ? urduFont : {}}>
                  {isUrdu ? 'کیا آپ ڈرائیور ہیں؟' : 'Are you a driver?'}{' '}
                </span>
                <button
                  onClick={() => { setShowDriverForm(true); setDriverSubmitted(false); }}
                  className="text-xs text-[#1B4F72] dark:text-[#2ECC71] font-semibold hover:underline"
                  style={isUrdu ? urduFont : {}}
                >
                  {isUrdu ? 'رسائی کی درخواست کریں ←' : 'Request Access →'}
                </button>
              </div>
            </div>

            <p className="text-center text-gray-600 dark:text-gray-400 text-sm mt-6" style={isUrdu ? urduFont : {}}>
              {t('login.noAccount')}{' '}
              <Link to="/signup" className="text-[#1B4F72] dark:text-[#2ECC71] font-semibold hover:underline" style={isUrdu ? urduFont : {}}>
                {t('login.signUpLink')}
              </Link>
            </p>
          </div>
        </div>
      </div>
      {/* Driver Request Access Modal */}
      {showDriverForm && (
        <div
          className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
          onClick={() => setShowDriverForm(false)}
        >
          <div
            className="bg-white dark:bg-[#1E293B] rounded-2xl p-8 max-w-md w-full shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white" style={isUrdu ? urduFont : {}}>
                {isUrdu ? 'ڈرائیور رسائی کی درخواست' : 'Driver Access Request'}
              </h2>
              <button onClick={() => setShowDriverForm(false)} className="p-1.5 rounded-full hover:bg-gray-100 dark:hover:bg-[#334155] transition-colors">
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            {driverSubmitted ? (
              <div className="text-center py-4">
                <div className="w-14 h-14 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">✅</span>
                </div>
                <p className="font-semibold text-gray-900 dark:text-white mb-2" style={isUrdu ? urduFont : {}}>
                  {isUrdu ? 'درخواست بھیج دی گئی!' : 'Request Sent!'}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400" style={isUrdu ? urduFont : {}}>
                  {isUrdu
                    ? 'درخواست ایڈمن کو بھیج دی گئی۔ 24 گھنٹوں میں آپ سے رابطہ کیا جائے گا۔'
                    : 'Request sent to Admin. You will be contacted within 24 hours.'}
                </p>
                <button
                  onClick={() => setShowDriverForm(false)}
                  className="mt-5 px-6 py-2.5 bg-gradient-to-r from-[#1B4F72] to-[#2ECC71] text-white rounded-xl text-sm font-semibold"
                  style={isUrdu ? urduFont : {}}
                >
                  {isUrdu ? 'بند کریں' : 'Close'}
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => { e.preventDefault(); setDriverSubmitted(true); }}
                className="space-y-4"
              >
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5" style={isUrdu ? urduFont : {}}>
                    {isUrdu ? 'پورا نام' : 'Full Name'}
                  </label>
                  <input
                    type="text"
                    required
                    value={driverForm.name}
                    onChange={(e) => setDriverForm(p => ({ ...p, name: e.target.value }))}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-[#334155] bg-white dark:bg-[#0F172A] text-gray-900 dark:text-white focus:ring-2 focus:ring-[#2ECC71] transition-colors"
                    style={isUrdu ? urduFont : {}}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5" style={isUrdu ? urduFont : {}}>
                    {isUrdu ? 'فون نمبر' : 'Phone Number'}
                  </label>
                  <input
                    type="tel"
                    required
                    value={driverForm.phone}
                    onChange={(e) => setDriverForm(p => ({ ...p, phone: e.target.value }))}
                    placeholder="03XX-XXXXXXX"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-[#334155] bg-white dark:bg-[#0F172A] text-gray-900 dark:text-white focus:ring-2 focus:ring-[#2ECC71] transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5" style={isUrdu ? urduFont : {}}>
                    {isUrdu ? 'لائسنس نمبر' : 'License Number'}
                  </label>
                  <input
                    type="text"
                    required
                    value={driverForm.license}
                    onChange={(e) => setDriverForm(p => ({ ...p, license: e.target.value }))}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-[#334155] bg-white dark:bg-[#0F172A] text-gray-900 dark:text-white focus:ring-2 focus:ring-[#2ECC71] transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5" style={isUrdu ? urduFont : {}}>
                    {isUrdu ? 'روٹ' : 'Route'}
                  </label>
                  <select
                    required
                    value={driverForm.route}
                    onChange={(e) => setDriverForm(p => ({ ...p, route: e.target.value }))}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-[#334155] bg-white dark:bg-[#0F172A] text-gray-900 dark:text-white focus:ring-2 focus:ring-[#2ECC71] transition-colors"
                    style={isUrdu ? urduFont : {}}
                  >
                    <option value="">{isUrdu ? 'روٹ منتخب کریں' : 'Select a route'}</option>
                    <option value="R-1">R-1 — Saddar → Tower</option>
                    <option value="R-3">R-3 — UP More → Korangi</option>
                    <option value="R-4">R-4 — Power House → KPT</option>
                    <option value="R-9">R-9 — Gulshan-e-Hadeed → KPT</option>
                  </select>
                </div>
                <button
                  type="submit"
                  className="w-full py-3 bg-gradient-to-r from-[#1B4F72] to-[#2ECC71] text-white rounded-xl font-semibold hover:shadow-lg transition-all"
                  style={isUrdu ? urduFont : {}}
                >
                  {isUrdu ? 'درخواست بھیجیں' : 'Send Request'}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
