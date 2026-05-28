// Sidebar — MatrixConvert
import { NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, FileInput, History, User, Settings,
  Shield, Zap, Brain, ChevronLeft, ChevronRight, LogOut,
  Layers
} from 'lucide-react';
import { useAuthStore } from '../../store/authStore.js';
import { useUIStore } from '../../store/uiStore.js';
import toast from 'react-hot-toast';

const NAV_ITEMS = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard', auth: true },
  { to: '/convert',   icon: FileInput,       label: 'Convert',   auth: false },
  { to: '/batch',     icon: Layers,          label: 'Batch',     auth: true },
  { to: '/history',   icon: History,         label: 'History',   auth: true },
  { to: '/ai',        icon: Brain,           label: 'AI Picks',  auth: true },
  { to: '/profile',   icon: User,            label: 'Profile',   auth: true },
  { to: '/settings',  icon: Settings,        label: 'Settings',  auth: true },
  { to: '/admin',     icon: Shield,          label: 'Admin',     auth: true, adminOnly: true },
];

export default function Sidebar() {
  const { user, isAuthenticated, logout } = useAuthStore();
  const { sidebarCollapsed, toggleSidebar } = useUIStore();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    toast.success('Logged out successfully');
    navigate('/');
  };

  const filteredNav = NAV_ITEMS.filter(item => {
    if (item.adminOnly && user?.role !== 'admin') return false;
    if (item.auth && !isAuthenticated) return false;
    return true;
  });

  const w = sidebarCollapsed ? '4rem' : '16rem';

  return (
    <motion.aside
      animate={{ width: w }}
      transition={{ duration: 0.25, ease: 'easeInOut' }}
      className="fixed left-0 top-0 h-full glass-strong border-r border-cyber-border flex flex-col"
      style={{ zIndex: 50 }}
    >
      {/* Logo */}
      <div className="flex items-center justify-between px-4 py-5 border-b border-cyber-border">
        <AnimatePresence>
          {!sidebarCollapsed && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.15 }}
            >
              <span className="text-lg font-black tracking-widest gradient-text">
                MATRIX<span className="text-white text-sm">CONVERT</span>
              </span>
            </motion.div>
          )}
        </AnimatePresence>
        <button
          onClick={toggleSidebar}
          className="p-1.5 rounded text-matrix-400 hover:text-matrix-300 hover:bg-cyber-muted transition-colors ml-auto"
        >
          {sidebarCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-4 space-y-1 px-2 overflow-y-auto">
        {filteredNav.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-sm font-mono text-sm transition-all duration-150 group relative overflow-hidden
              ${isActive
                ? 'text-matrix-400 bg-matrix-900/40 border-l-2 border-matrix-400'
                : 'text-slate-400 hover:text-matrix-300 hover:bg-cyber-muted'
              }`
            }
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <motion.div
                    layoutId="sidebar-indicator"
                    className="absolute inset-0 bg-matrix-950/60"
                    style={{ borderRadius: 2 }}
                  />
                )}
                <Icon
                  size={18}
                  className={`relative z-10 flex-shrink-0 transition-colors ${isActive ? 'text-matrix-400' : 'text-slate-500 group-hover:text-matrix-400'}`}
                />
                <AnimatePresence>
                  {!sidebarCollapsed && (
                    <motion.span
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.1 }}
                      className="relative z-10 truncate"
                    >
                      {label}
                    </motion.span>
                  )}
                </AnimatePresence>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* User section */}
      <div className="border-t border-cyber-border p-3 space-y-2">
        {isAuthenticated ? (
          <>
            <div className={`flex items-center gap-3 px-2 py-1.5 ${sidebarCollapsed ? 'justify-center' : ''}`}>
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-matrix-500 to-cyan-600 flex items-center justify-center flex-shrink-0 text-xs font-bold text-black">
                {user?.username?.[0]?.toUpperCase() || 'U'}
              </div>
              <AnimatePresence>
                {!sidebarCollapsed && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="min-w-0">
                    <p className="text-xs font-semibold text-white truncate">{user?.username}</p>
                    <p className="text-xs text-matrix-600 truncate">{user?.role}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            <button
              onClick={handleLogout}
              className={`w-full flex items-center gap-3 px-3 py-2 text-xs text-red-400 hover:text-red-300 hover:bg-red-950/30 rounded-sm transition-colors ${sidebarCollapsed ? 'justify-center' : ''}`}
            >
              <LogOut size={14} />
              {!sidebarCollapsed && <span>Logout</span>}
            </button>
          </>
        ) : (
          <NavLink
            to="/login"
            className={`flex items-center gap-3 px-3 py-2 text-xs text-matrix-400 hover:text-matrix-300 hover:bg-cyber-muted rounded-sm transition-colors ${sidebarCollapsed ? 'justify-center' : ''}`}
          >
            <Zap size={14} />
            {!sidebarCollapsed && <span>Sign In</span>}
          </NavLink>
        )}
      </div>
    </motion.aside>
  );
}
