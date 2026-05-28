// TopBar — MatrixConvert
import { Link, useLocation } from 'react-router-dom';
import { Bell, Search, Zap, Radio } from 'lucide-react';
import { useAuthStore } from '../../store/authStore.js';
import { useUIStore } from '../../store/uiStore.js';
import { motion } from 'framer-motion';

const BREADCRUMBS = {
  '/dashboard': 'Dashboard',
  '/convert':   'Converter',
  '/batch':     'Batch Converter',
  '/history':   'Conversion History',
  '/profile':   'Profile',
  '/settings':  'Settings',
  '/admin':     'Admin Panel',
  '/ai':        'AI Recommendations',
};

export default function TopBar() {
  const { user, isAuthenticated } = useAuthStore();
  const { toggleMatrixRain, matrixRainActive } = useUIStore();
  const location = useLocation();

  const pageTitle = BREADCRUMBS[location.pathname] || 'MatrixConvert';

  return (
    <header className="glass-strong border-b border-cyber-border px-6 py-3 flex items-center justify-between sticky top-0 z-40">
      {/* Left — breadcrumb */}
      <div className="flex items-center gap-2">
        <span className="text-matrix-600 text-xs font-mono">~/</span>
        <span className="text-matrix-400 text-sm font-mono font-semibold">{pageTitle}</span>
        {/* Scan line status */}
        <div className="flex items-center gap-1.5 ml-4">
          <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
          <span className="text-xs text-green-400 font-mono">ONLINE</span>
        </div>
      </div>

      {/* Right — actions */}
      <div className="flex items-center gap-3">
        {/* Matrix rain toggle */}
        <button
          onClick={toggleMatrixRain}
          title="Toggle Matrix Rain"
          className={`p-2 rounded-sm border transition-all duration-200 ${
            matrixRainActive
              ? 'border-matrix-500 text-matrix-400 bg-matrix-950/50'
              : 'border-cyber-border text-slate-600 hover:border-matrix-600 hover:text-matrix-500'
          }`}
        >
          <Radio size={14} />
        </button>

        {/* Notification bell */}
        {isAuthenticated && (
          <button className="p-2 rounded-sm border border-cyber-border text-slate-500 hover:text-matrix-400 hover:border-matrix-600 transition-all">
            <Bell size={14} />
          </button>
        )}

        {/* User avatar or login */}
        {isAuthenticated ? (
          <Link to="/profile" className="flex items-center gap-2 group">
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-matrix-500 to-cyan-600 flex items-center justify-center text-xs font-bold text-black">
              {user?.username?.[0]?.toUpperCase() || 'U'}
            </div>
            <span className="text-xs text-matrix-400 group-hover:text-matrix-300 font-mono hidden sm:block">
              {user?.username}
            </span>
          </Link>
        ) : (
          <Link
            to="/login"
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono border border-matrix-600 text-matrix-400 hover:bg-matrix-950 transition-all rounded-sm"
          >
            <Zap size={12} />
            Sign In
          </Link>
        )}
      </div>
    </header>
  );
}
