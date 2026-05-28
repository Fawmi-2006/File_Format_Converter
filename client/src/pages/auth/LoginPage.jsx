// Login Page — MatrixConvert
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Zap, Eye, EyeOff, Lock, Mail } from 'lucide-react';
import { useAuthStore } from '../../store/authStore.js';
import { GlassCard, Button, Input } from '../../components/ui/index.jsx';
import toast from 'react-hot-toast';

export default function LoginPage() {
  const { login, isLoading } = useAuthStore();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.email) e.email = 'Email is required';
    if (!form.password) e.password = 'Password is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    const result = await login(form.email, form.password);
    if (result.success) {
      toast.success('Welcome back, operator.');
      navigate('/dashboard');
    } else {
      toast.error(result.error);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <GlassCard className="glass-strong" glow>
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-sm bg-matrix-950 border border-matrix-700 mb-4">
            <Lock size={20} className="text-matrix-400" />
          </div>
          <h1 className="text-xl font-black font-mono text-white mb-1">SYSTEM ACCESS</h1>
          <p className="text-xs text-slate-500 font-mono">Enter your credentials to authenticate</p>
        </div>

        {/* Demo credentials hint */}
        <div className="glass border border-matrix-900 rounded-sm p-3 mb-6 font-mono text-xs">
          <span className="text-matrix-600">demo → </span>
          <span className="text-matrix-400">demo@matrixconvert.io</span>
          <span className="text-matrix-600"> / </span>
          <span className="text-matrix-400">Demo@MatrixConvert1</span>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Email */}
          <div className="space-y-1.5">
            <label className="text-xs text-slate-400 font-mono uppercase tracking-wider flex items-center gap-1.5">
              <Mail size={10} /> Email Address
            </label>
            <input
              type="email"
              value={form.email}
              onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
              placeholder="operator@matrix.io"
              className={`w-full bg-cyber-panel border rounded-sm px-4 py-2.5 text-sm font-mono text-white placeholder-slate-700
                focus:outline-none focus:border-matrix-500 focus:ring-1 focus:ring-matrix-500/30 transition-all
                ${errors.email ? 'border-red-700' : 'border-cyber-border'}`}
            />
            {errors.email && <p className="text-xs text-red-400 font-mono">{errors.email}</p>}
          </div>

          {/* Password */}
          <div className="space-y-1.5">
            <label className="text-xs text-slate-400 font-mono uppercase tracking-wider flex items-center gap-1.5">
              <Lock size={10} /> Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={form.password}
                onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
                placeholder="••••••••"
                className={`w-full bg-cyber-panel border rounded-sm px-4 py-2.5 pr-10 text-sm font-mono text-white placeholder-slate-700
                  focus:outline-none focus:border-matrix-500 focus:ring-1 focus:ring-matrix-500/30 transition-all
                  ${errors.password ? 'border-red-700' : 'border-cyber-border'}`}
              />
              <button
                type="button"
                onClick={() => setShowPassword(v => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-matrix-400"
              >
                {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
              </button>
            </div>
            {errors.password && <p className="text-xs text-red-400 font-mono">{errors.password}</p>}
          </div>

          <Button type="submit" loading={isLoading} className="w-full mt-2">
            <Zap size={16} />
            AUTHENTICATE
          </Button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-xs text-slate-500 font-mono">
            No account?{' '}
            <Link to="/register" className="text-matrix-400 hover:text-matrix-300 transition-colors">
              Create one
            </Link>
          </p>
        </div>
      </GlassCard>
    </motion.div>
  );
}
