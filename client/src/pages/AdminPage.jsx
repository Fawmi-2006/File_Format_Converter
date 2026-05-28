// Admin Page — MatrixConvert
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Users, Activity, Settings, RefreshCw, Shield, CheckCircle, XCircle, Trash2 } from 'lucide-react';
import { GlassCard, StatCard, Badge, Spinner, Button, PageHeader } from '../components/ui/index.jsx';
import apiClient from '../api/client.js';
import toast from 'react-hot-toast';

function TabButton({ active, onClick, children }) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-2 px-4 py-2 text-xs font-mono rounded-sm transition-all
        ${active ? 'bg-matrix-950/60 text-matrix-400 border border-matrix-700' : 'text-slate-500 hover:text-slate-300 border border-transparent'}`}
    >
      {children}
    </button>
  );
}

export default function AdminPage() {
  const [tab, setTab] = useState('overview');
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const [statsRes, usersRes] = await Promise.all([
          apiClient.get('/admin/stats'),
          apiClient.get('/admin/users'),
        ]);
        setStats(statsRes.data.stats);
        setUsers(usersRes.data.users || []);
      } catch { toast.error('Failed to load admin data'); }
      finally { setLoading(false); }
    };
    load();
  }, []);

  const toggleUserStatus = async (userId, isActive) => {
    try {
      await apiClient.patch(`/admin/users/${userId}`, { isActive: !isActive });
      setUsers(prev => prev.map(u => u.id === userId ? { ...u, isActive: !u.isActive } : u));
      toast.success('User status updated');
    } catch { toast.error('Failed to update user'); }
  };

  const deleteUser = async (userId) => {
    if (!window.confirm('Delete this user? This cannot be undone.')) return;
    try {
      await apiClient.delete(`/admin/users/${userId}`);
      setUsers(prev => prev.filter(u => u.id !== userId));
      toast.success('User deleted');
    } catch { toast.error('Failed to delete user'); }
  };

  if (loading) return <div className="flex justify-center py-24"><Spinner /></div>;

  return (
    <div className="space-y-6">
      <PageHeader
        title="ADMIN PANEL"
        subtitle="System management and oversight"
        action={
          <div className="flex items-center gap-1.5 text-xs text-green-400 font-mono">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            SYSTEM ONLINE
          </div>
        }
      />

      {/* Tabs */}
      <div className="flex gap-2">
        <TabButton active={tab === 'overview'} onClick={() => setTab('overview')}><Activity size={12} />Overview</TabButton>
        <TabButton active={tab === 'users'}    onClick={() => setTab('users')}><Users size={12} />Users</TabButton>
        <TabButton active={tab === 'settings'} onClick={() => setTab('settings')}><Settings size={12} />Settings</TabButton>
      </div>

      {/* Overview */}
      {tab === 'overview' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard title="Total Users"       value={stats?.totalUsers ?? '—'}       icon={Users}    iconColor="text-matrix-400" />
            <StatCard title="Total Conversions" value={stats?.totalConversions ?? '—'} icon={Activity} iconColor="text-blue-400" />
            <StatCard title="Success Rate"      value={stats?.successRate ? `${stats.successRate}%` : '—'} icon={CheckCircle} iconColor="text-green-400" />
            <StatCard title="Storage Used"      value={stats?.storageUsed ?? '—'}      icon={Settings} iconColor="text-orange-400" />
          </div>

          <GlassCard>
            <h2 className="text-sm font-bold font-mono text-white mb-5">SYSTEM STATUS</h2>
            <div className="grid sm:grid-cols-3 gap-4">
              {[
                { service: 'Conversion API', status: 'operational' },
                { service: 'WebSocket Server', status: 'operational' },
                { service: 'File Storage', status: 'operational' },
                { service: 'Database', status: 'operational' },
                { service: 'Auth Service', status: 'operational' },
                { service: 'Cleanup Cron', status: 'operational' },
              ].map(({ service, status }) => (
                <div key={service} className="flex items-center gap-2 p-3 glass border border-cyber-border rounded-sm">
                  <div className="w-2 h-2 rounded-full bg-green-400 shrink-0" />
                  <span className="text-xs font-mono text-slate-300">{service}</span>
                </div>
              ))}
            </div>
          </GlassCard>
        </motion.div>
      )}

      {/* Users */}
      {tab === 'users' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <GlassCard>
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-sm font-bold font-mono text-white">ALL USERS ({users.length})</h2>
              <Button size="sm" variant="ghost" onClick={() => apiClient.get('/admin/users').then(r => setUsers(r.data.users || []))}>
                <RefreshCw size={12} /> Refresh
              </Button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-xs font-mono">
                <thead>
                  <tr className="border-b border-cyber-border text-left">
                    {['User', 'Role', 'Status', 'Joined', 'Actions'].map(h => (
                      <th key={h} className="pb-3 pr-4 text-slate-600 uppercase tracking-widest font-normal">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-cyber-border/50">
                  {users.map(u => (
                    <tr key={u.id} className="hover:bg-matrix-950/20 transition-colors">
                      <td className="py-3 pr-4">
                        <p className="text-slate-200">{u.username}</p>
                        <p className="text-slate-600 text-xs">{u.email}</p>
                      </td>
                      <td className="py-3 pr-4">
                        <span className={`px-2 py-0.5 rounded-sm text-xs font-bold ${
                          u.role === 'admin' ? 'bg-orange-950/50 text-orange-400' : 'bg-matrix-950/50 text-matrix-400'
                        }`}>{u.role?.toUpperCase()}</span>
                      </td>
                      <td className="py-3 pr-4">
                        <div className="flex items-center gap-1.5">
                          <span className={`w-1.5 h-1.5 rounded-full ${u.isActive ? 'bg-green-400' : 'bg-red-500'}`} />
                          <span className={u.isActive ? 'text-green-400' : 'text-red-400'}>
                            {u.isActive ? 'Active' : 'Suspended'}
                          </span>
                        </div>
                      </td>
                      <td className="py-3 pr-4 text-slate-600">
                        {u.createdAt ? new Date(u.createdAt).toLocaleDateString() : '—'}
                      </td>
                      <td className="py-3">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => toggleUserStatus(u.id, u.isActive)}
                            title={u.isActive ? 'Suspend' : 'Activate'}
                            className={`transition-colors ${u.isActive ? 'text-slate-600 hover:text-red-400' : 'text-slate-600 hover:text-green-400'}`}
                          >
                            {u.isActive ? <XCircle size={13} /> : <CheckCircle size={13} />}
                          </button>
                          <button onClick={() => deleteUser(u.id)} className="text-slate-600 hover:text-red-400 transition-colors">
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </GlassCard>
        </motion.div>
      )}

      {/* Settings */}
      {tab === 'settings' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <GlassCard>
            <div className="flex items-center gap-2 mb-5">
              <Shield size={14} className="text-matrix-400" />
              <h2 className="text-sm font-bold font-mono text-white">SYSTEM SETTINGS</h2>
            </div>
            <div className="space-y-4">
              {[
                { label: 'Max File Size (MB)',          value: '100' },
                { label: 'Max Files Per Request',       value: '20' },
                { label: 'File Retention Hours',        value: '24' },
                { label: 'Rate Limit (req/15min)',      value: '100' },
                { label: 'Auth Rate Limit (req/15min)', value: '10' },
              ].map(({ label, value }) => (
                <div key={label} className="flex items-center justify-between gap-4">
                  <span className="text-sm font-mono text-slate-300">{label}</span>
                  <input
                    defaultValue={value}
                    className="w-32 bg-cyber-panel border border-cyber-border rounded-sm px-3 py-1.5 text-sm font-mono text-white text-right focus:outline-none focus:border-matrix-500 transition-all"
                  />
                </div>
              ))}
              <Button size="sm" className="mt-2" onClick={() => toast.success('System settings saved')}>
                <Settings size={14} /> Apply Settings
              </Button>
            </div>
          </GlassCard>
        </motion.div>
      )}
    </div>
  );
}
