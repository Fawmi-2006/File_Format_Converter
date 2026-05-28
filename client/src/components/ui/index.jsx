// Reusable UI Components — MatrixConvert
import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';

// ── GlassCard ────────────────────────────────────────────────
export function GlassCard({ children, className = '', glow = false, hover = true, ...props }) {
  return (
    <motion.div
      whileHover={hover ? { scale: 1.005 } : {}}
      className={`glass rounded-sm p-5 relative overflow-hidden ${glow ? 'border-neon' : ''} ${className}`}
      {...props}
    >
      {/* Corner accent */}
      <div className="absolute top-0 left-0 w-4 h-4 border-t border-l border-matrix-500/50 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-matrix-500/50 pointer-events-none" />
      {children}
    </motion.div>
  );
}

// ── StatCard ─────────────────────────────────────────────────
export function StatCard({ label, value, icon: Icon, color = 'cyan', trend, sub }) {
  const colors = {
    cyan:   { text: 'text-matrix-400', bg: 'bg-matrix-950/50', border: 'border-matrix-800', glow: 'rgba(0,212,255,0.2)' },
    green:  { text: 'text-green-400',  bg: 'bg-green-950/50',  border: 'border-green-900',  glow: 'rgba(0,255,136,0.2)' },
    purple: { text: 'text-purple-400', bg: 'bg-purple-950/50', border: 'border-purple-900', glow: 'rgba(155,89,255,0.2)' },
    red:    { text: 'text-red-400',    bg: 'bg-red-950/50',    border: 'border-red-900',    glow: 'rgba(255,0,64,0.2)' },
    orange: { text: 'text-orange-400', bg: 'bg-orange-950/50', border: 'border-orange-900', glow: 'rgba(255,107,0,0.2)' },
  };
  const c = colors[color] || colors.cyan;

  return (
    <GlassCard hover className={`border ${c.border}`} style={{ boxShadow: `0 0 20px ${c.glow}` }}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs text-slate-500 font-mono uppercase tracking-widest mb-1">{label}</p>
          <p className={`text-3xl font-black font-mono ${c.text}`}>{value}</p>
          {sub && <p className="text-xs text-slate-600 mt-1">{sub}</p>}
        </div>
        {Icon && (
          <div className={`p-2.5 rounded-sm ${c.bg}`}>
            <Icon size={20} className={c.text} />
          </div>
        )}
      </div>
      {trend && (
        <div className={`mt-3 text-xs font-mono ${trend >= 0 ? 'text-green-400' : 'text-red-400'}`}>
          {trend >= 0 ? '▲' : '▼'} {Math.abs(trend)}% vs last week
        </div>
      )}
    </GlassCard>
  );
}

// ── Button ───────────────────────────────────────────────────
export function Button({ children, variant = 'primary', size = 'md', loading = false, disabled = false, className = '', ...props }) {
  const variants = {
    primary:  'bg-gradient-to-r from-matrix-500 to-blue-600 text-black font-bold hover:from-matrix-400 hover:to-blue-500 shadow-neon-sm hover:shadow-neon-md',
    secondary:'border border-matrix-700 text-matrix-400 hover:border-matrix-500 hover:text-matrix-300 hover:bg-matrix-950/50',
    danger:   'bg-red-600/20 border border-red-600/50 text-red-400 hover:bg-red-600/30 hover:border-red-500',
    ghost:    'text-slate-400 hover:text-matrix-400 hover:bg-cyber-muted',
  };
  const sizes = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-5 py-2.5 text-sm',
    lg: 'px-7 py-3.5 text-base',
  };

  return (
    <button
      disabled={disabled || loading}
      className={`flex items-center justify-center gap-2 font-mono rounded-sm transition-all duration-200 ${variants[variant]} ${sizes[size]} ${disabled || loading ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'} ${className}`}
      {...props}
    >
      {loading && <Loader2 size={14} className="animate-spin" />}
      {children}
    </button>
  );
}

// ── Input ────────────────────────────────────────────────────
export function Input({ label, error, className = '', ...props }) {
  return (
    <div className="space-y-1.5">
      {label && <label className="text-xs text-slate-400 font-mono uppercase tracking-wider">{label}</label>}
      <input
        className={`w-full bg-cyber-panel border border-cyber-border rounded-sm px-4 py-2.5 text-sm font-mono text-white placeholder-slate-600
          focus:outline-none focus:border-matrix-500 focus:ring-1 focus:ring-matrix-500/30 transition-all
          ${error ? 'border-red-600 focus:border-red-500' : ''}
          ${className}`}
        {...props}
      />
      {error && <p className="text-xs text-red-400 font-mono">{error}</p>}
    </div>
  );
}

// ── Select ───────────────────────────────────────────────────
export function Select({ label, error, children, className = '', ...props }) {
  return (
    <div className="space-y-1.5">
      {label && <label className="text-xs text-slate-400 font-mono uppercase tracking-wider">{label}</label>}
      <select
        className={`w-full bg-cyber-panel border border-cyber-border rounded-sm px-4 py-2.5 text-sm font-mono text-white
          focus:outline-none focus:border-matrix-500 focus:ring-1 focus:ring-matrix-500/30 transition-all appearance-none cursor-pointer
          ${error ? 'border-red-600' : ''}
          ${className}`}
        {...props}
      >
        {children}
      </select>
      {error && <p className="text-xs text-red-400 font-mono">{error}</p>}
    </div>
  );
}

// ── Badge ────────────────────────────────────────────────────
export function Badge({ status, children }) {
  const map = {
    pending:    'badge-pending',
    processing: 'badge-processing',
    completed:  'badge-completed',
    failed:     'badge-failed',
  };
  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-sm text-xs font-mono ${map[status] || 'text-slate-400 bg-slate-800 border border-slate-700'}`}>
      {status === 'processing' && <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />}
      {children || status}
    </span>
  );
}

// ── ProgressBar ──────────────────────────────────────────────
export function ProgressBar({ value = 0, label, color = 'cyan' }) {
  const colors = {
    cyan:   'from-matrix-500 to-blue-600',
    green:  'from-green-500 to-emerald-600',
    red:    'from-red-500 to-pink-600',
  };
  return (
    <div className="space-y-1">
      {label && (
        <div className="flex justify-between text-xs font-mono text-slate-400">
          <span>{label}</span>
          <span>{Math.round(value)}%</span>
        </div>
      )}
      <div className="h-1.5 bg-cyber-muted rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${Math.min(value, 100)}%` }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className={`h-full rounded-full bg-gradient-to-r ${colors[color] || colors.cyan}`}
          style={{ boxShadow: '0 0 8px rgba(0,212,255,0.6)' }}
        />
      </div>
    </div>
  );
}

// ── Spinner ──────────────────────────────────────────────────
export function Spinner({ size = 24 }) {
  return (
    <div
      className="spinner"
      style={{ width: size, height: size }}
    />
  );
}

// ── EmptyState ───────────────────────────────────────────────
export function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      {Icon && <Icon size={48} className="text-matrix-800 mb-4" />}
      <h3 className="text-lg font-bold text-slate-400 mb-2">{title}</h3>
      {description && <p className="text-sm text-slate-600 max-w-sm mb-6">{description}</p>}
      {action}
    </div>
  );
}

// ── PageHeader ───────────────────────────────────────────────
export function PageHeader({ title, subtitle, actions }) {
  return (
    <div className="flex items-start justify-between mb-8">
      <div>
        <h1 className="text-2xl font-black font-mono gradient-text mb-1">{title}</h1>
        {subtitle && <p className="text-sm text-slate-500 font-mono">{subtitle}</p>}
      </div>
      {actions && <div className="flex items-center gap-3">{actions}</div>}
    </div>
  );
}

// ── Table ────────────────────────────────────────────────────
export function Table({ headers, children, className = '' }) {
  return (
    <div className={`overflow-x-auto ${className}`}>
      <table className="w-full text-sm font-mono">
        <thead>
          <tr className="border-b border-cyber-border">
            {headers.map((h, i) => (
              <th key={i} className="text-left py-3 px-4 text-xs text-slate-500 uppercase tracking-widest font-semibold">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  );
}

export function TableRow({ children, className = '', onClick }) {
  return (
    <tr
      onClick={onClick}
      className={`border-b border-cyber-border/50 hover:bg-matrix-950/30 transition-colors ${onClick ? 'cursor-pointer' : ''} ${className}`}
    >
      {children}
    </tr>
  );
}

export function TableCell({ children, className = '' }) {
  return (
    <td className={`py-3 px-4 text-slate-300 ${className}`}>{children}</td>
  );
}
