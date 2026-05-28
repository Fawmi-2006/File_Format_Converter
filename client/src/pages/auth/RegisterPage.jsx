// Register Page — MatrixConvert
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { UserPlus, Eye, EyeOff, Zap } from 'lucide-react';
import { useAuthStore } from '../../store/authStore.js';
import { GlassCard, Button } from '../../components/ui/index.jsx';
import toast from 'react-hot-toast';

export default function RegisterPage() {
  const { register, isLoading } = useAuthStore();
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: '', email: '', password: '', confirm: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.username || !/^[a-zA-Z0-9_]{3,20}$/.test(form.username))
      e.username = 'Username must be 3-20 alphanumeric characters';
    if (!form.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.email = 'Valid email required';
    if (!form.password || form.password.length < 8)
      e.password = 'Password must be at least 8 characters';
    if (form.password !== form.confirm)
      e.confirm = 'Passwords do not match';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    const result = await register(form.username, form.email, form.password);
    if (result.success) {
      toast.success('Account created. Welcome to the Matrix.');
      navigate('/dashboard');
    } else {
      toast.error(result.error);
    }
  };

  const field = (name, type = 'text', placeholder, extraProps = {}) => (
    <div className="space-y-1.5">
      <label className="text-xs text-slate-400 font-mono uppercase tracking-wider">{name}</label>
      <div className="relative">
        <input
          type={name === 'Password' && !showPassword ? 'password' : name === 'Confirm Password' && !showPassword ? 'password' : type}
          value={form[name.toLowerCase().replace(' ', '')] || ''}
          onChange={e => setForm(f => ({ ...f, [name.toLowerCase().replace(' ', '')]: e.target.value }))}
          placeholder={placeholder}
          className={`w-full bg-cyber-panel border rounded-sm px-4 py-2.5 text-sm font-mono text-white placeholder-slate-700
            focus:outline-none focus:border-matrix-500 focus:ring-1 focus:ring-matrix-500/30 transition-all
            ${errors[name.toLowerCase().replace(' ', '')] ? 'border-red-700' : 'border-cyber-border'}`}
          {...extraProps}
        />
        {(name === 'Password' || name === 'Confirm Password') && (
          <button type="button" onClick={() => setShowPassword(v => !v)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-matrix-400">
            {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
          </button>
        )}
      </div>
      {errors[name.toLowerCase().replace(' ', '')] && (
        <p className="text-xs text-red-400 font-mono">{errors[name.toLowerCase().replace(' ', '')]}</p>
      )}
    </div>
  );

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
      <GlassCard className="glass-strong" glow>
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-sm bg-matrix-950 border border-matrix-700 mb-4">
            <UserPlus size={20} className="text-matrix-400" />
          </div>
          <h1 className="text-xl font-black font-mono text-white mb-1">CREATE ACCOUNT</h1>
          <p className="text-xs text-slate-500 font-mono">Join the MatrixConvert network</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs text-slate-400 font-mono uppercase tracking-wider">Username</label>
            <input
              type="text"
              value={form.username}
              onChange={e => setForm(f => ({ ...f, username: e.target.value }))}
              placeholder="operator_name"
              className={`w-full bg-cyber-panel border rounded-sm px-4 py-2.5 text-sm font-mono text-white placeholder-slate-700 focus:outline-none focus:border-matrix-500 focus:ring-1 focus:ring-matrix-500/30 transition-all ${errors.username ? 'border-red-700' : 'border-cyber-border'}`}
            />
            {errors.username && <p className="text-xs text-red-400 font-mono">{errors.username}</p>}
          </div>

          <div className="space-y-1.5">
            <label className="text-xs text-slate-400 font-mono uppercase tracking-wider">Email</label>
            <input
              type="email"
              value={form.email}
              onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
              placeholder="you@matrix.io"
              className={`w-full bg-cyber-panel border rounded-sm px-4 py-2.5 text-sm font-mono text-white placeholder-slate-700 focus:outline-none focus:border-matrix-500 focus:ring-1 focus:ring-matrix-500/30 transition-all ${errors.email ? 'border-red-700' : 'border-cyber-border'}`}
            />
            {errors.email && <p className="text-xs text-red-400 font-mono">{errors.email}</p>}
          </div>

          <div className="space-y-1.5">
            <label className="text-xs text-slate-400 font-mono uppercase tracking-wider">Password</label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={form.password}
                onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
                placeholder="Min 8 characters"
                className={`w-full bg-cyber-panel border rounded-sm px-4 py-2.5 pr-10 text-sm font-mono text-white placeholder-slate-700 focus:outline-none focus:border-matrix-500 focus:ring-1 focus:ring-matrix-500/30 transition-all ${errors.password ? 'border-red-700' : 'border-cyber-border'}`}
              />
              <button type="button" onClick={() => setShowPassword(v => !v)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-matrix-400">
                {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
              </button>
            </div>
            {errors.password && <p className="text-xs text-red-400 font-mono">{errors.password}</p>}
          </div>

          <div className="space-y-1.5">
            <label className="text-xs text-slate-400 font-mono uppercase tracking-wider">Confirm Password</label>
            <input
              type={showPassword ? 'text' : 'password'}
              value={form.confirm}
              onChange={e => setForm(f => ({ ...f, confirm: e.target.value }))}
              placeholder="Repeat password"
              className={`w-full bg-cyber-panel border rounded-sm px-4 py-2.5 text-sm font-mono text-white placeholder-slate-700 focus:outline-none focus:border-matrix-500 focus:ring-1 focus:ring-matrix-500/30 transition-all ${errors.confirm ? 'border-red-700' : 'border-cyber-border'}`}
            />
            {errors.confirm && <p className="text-xs text-red-400 font-mono">{errors.confirm}</p>}
          </div>

          <Button type="submit" loading={isLoading} className="w-full mt-2">
            <Zap size={16} />
            INITIALIZE ACCOUNT
          </Button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-xs text-slate-500 font-mono">
            Already have an account?{' '}
            <Link to="/login" className="text-matrix-400 hover:text-matrix-300 transition-colors">Sign in</Link>
          </p>
        </div>
      </GlassCard>
    </motion.div>
  );
}
