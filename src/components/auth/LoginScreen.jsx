import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { loginApi } from '../../services/api';

export const LoginScreen = ({ onLoginSuccess }) => {
  const [username, setUsername] = useState('sadatcse@gmail.com');
  const [password, setPassword] = useState('12345678');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [rememberMe, setRememberMe] = useState(true);

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!username || !password) {
      setErrorMsg('Please enter both username/email and password.');
      return;
    }

    setLoading(true);
    setErrorMsg('');

    try {
      const data = await loginApi(username, password);
      if (data.success) {
        if (typeof window !== 'undefined') {
          localStorage.setItem('TEXFLOW_JWT_TOKEN', data.token);
          localStorage.setItem('TEXFLOW_USER', JSON.stringify(data.user));
        }
        if (onLoginSuccess) {
          onLoginSuccess(data.user);
        }
      } else {
        setErrorMsg(data.message || 'Login failed. Please check your credentials.');
      }
    } catch (err) {
      setErrorMsg(err.response?.data?.message || err.message || 'Authentication service error.');
    } finally {
      setLoading(false);
    }
  };

  const handleQuickLogin = (email, roleName) => {
    setUsername(email);
    setPassword('12345678');
  };

  return (
    <div className="min-h-screen w-full bg-slate-950 text-slate-100 flex items-center justify-center p-4 relative overflow-hidden font-sans selection:bg-sky-500 selection:text-white">
      {/* Background Decorative Glow Circles */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-sky-500/20 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none"></div>

      <div className="w-full max-w-md relative z-10 space-y-6">
        
        {/* Brand Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-tr from-sky-600 to-indigo-600 text-white font-bold text-3xl shadow-xl shadow-sky-500/30 mb-2">
            <i className="fa-solid fa-shirt"></i>
          </div>
          <h1 className="font-extrabold text-3xl text-white tracking-tight">TEXFLOW</h1>
          <p className="text-xs uppercase tracking-widest text-sky-400 font-semibold">Enterprise Garments ERP System</p>
        </div>

        {/* Login Card */}
        <div className="bg-slate-900/80 backdrop-blur-xl border border-slate-800 p-8 rounded-3xl shadow-2xl space-y-6">
          <div className="space-y-1 text-center">
            <h2 className="font-bold text-xl text-white">Sign In to Your Workspace</h2>
            <p className="text-xs text-slate-400">Enter your corporate credentials or choose a demo role below</p>
          </div>

          {errorMsg && (
            <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs font-semibold flex items-center space-x-2">
              <i className="fa-solid fa-triangle-exclamation text-base"></i>
              <span>{errorMsg}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                Corporate Username or Email
              </label>
              <div className="relative">
                <i className="fa-solid fa-envelope absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 text-sm"></i>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="sadatcse@gmail.com"
                  required
                  className="w-full pl-10 pr-4 py-2.5 text-sm bg-slate-950 border border-slate-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500 text-white placeholder-slate-600 transition"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                Account Password
              </label>
              <div className="relative">
                <i className="fa-solid fa-lock absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 text-sm"></i>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full pl-10 pr-10 py-2.5 text-sm bg-slate-950 border border-slate-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500 text-white placeholder-slate-600 transition"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 text-sm"
                >
                  <i className={`fa-solid ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs pt-1">
              <label className="flex items-center space-x-2 text-slate-400 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="rounded border-slate-800 bg-slate-950 text-sky-500 focus:ring-sky-500"
                />
                <span>Remember me</span>
              </label>
              <a href="#" onClick={(e) => { e.preventDefault(); alert('For demo, use default password: 12345678'); }} className="text-sky-400 hover:underline">
                Forgot password?
              </a>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-sky-600 to-indigo-600 hover:from-sky-500 hover:to-indigo-500 text-white font-bold text-sm shadow-lg shadow-sky-500/25 transition-all flex items-center justify-center space-x-2 disabled:opacity-50"
            >
              {loading ? (
                <>
                  <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                  <span>Authenticating...</span>
                </>
              ) : (
                <>
                  <span>Sign In to ERP Portal</span>
                  <i className="fa-solid fa-arrow-right text-xs"></i>
                </>
              )}
            </button>
          </form>

          {/* Quick Demo Login Roles */}
          <div className="pt-2 border-t border-slate-800 space-y-2">
            <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider text-center">Quick Demo Preset Logins</div>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => handleQuickLogin('sadatcse@gmail.com', 'Super Admin')}
                className="p-2 rounded-xl bg-slate-950 border border-slate-800 hover:border-sky-500/50 text-left transition"
              >
                <div className="text-xs font-bold text-sky-400">Super Admin</div>
                <div className="text-[10px] text-slate-500 truncate">sadatcse@gmail.com</div>
              </button>

              <button
                type="button"
                onClick={() => handleQuickLogin('hr@texflow.com', 'HR Manager')}
                className="p-2 rounded-xl bg-slate-950 border border-slate-800 hover:border-emerald-500/50 text-left transition"
              >
                <div className="text-xs font-bold text-emerald-400">HR Manager</div>
                <div className="text-[10px] text-slate-500 truncate">hr@texflow.com</div>
              </button>

              <button
                type="button"
                onClick={() => handleQuickLogin('prod@texflow.com', 'Production Lead')}
                className="p-2 rounded-xl bg-slate-950 border border-slate-800 hover:border-rose-500/50 text-left transition"
              >
                <div className="text-xs font-bold text-rose-400">Production Mgr</div>
                <div className="text-[10px] text-slate-500 truncate">prod@texflow.com</div>
              </button>

              <button
                type="button"
                onClick={() => handleQuickLogin('accounts@texflow.com', 'Accountant')}
                className="p-2 rounded-xl bg-slate-950 border border-slate-800 hover:border-amber-500/50 text-left transition"
              >
                <div className="text-xs font-bold text-amber-400">Accountant</div>
                <div className="text-[10px] text-slate-500 truncate">accounts@texflow.com</div>
              </button>
            </div>
          </div>
        </div>

        {/* Footer info */}
        <div className="text-center text-xs text-slate-500">
          TEXFLOW Enterprise Garments ERP v1.0 • Node.js & React SPA Architecture
        </div>

      </div>
    </div>
  );
};
