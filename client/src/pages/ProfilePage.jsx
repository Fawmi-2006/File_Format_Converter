// Profile Page — MatrixConvert
import { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Key, Save, Plus, Copy, Trash2, Eye, EyeOff } from 'lucide-react';
import { useAuthStore } from '../store/authStore.js';
import { GlassCard, Button, PageHeader } from '../components/ui/index.jsx';
import apiClient from '../api/client.js';
import toast from 'react-hot-toast';

function Avatar({ user, size = 'lg' }) {
  const s = size === 'lg' ? 'w-20 h-20 text-2xl' : 'w-10 h-10 text-sm';
  const initials = (user?.username || 'U').slice(0, 2).toUpperCase();
  return (
    <div className={`${s} rounded-sm bg-gradient-to-br from-matrix-700 to-blue-700 flex items-center justify-center font-black font-mono text-white border border-matrix-600`}>
      {user?.avatar ? <img src={user.avatar} alt="" className="w-full h-full object-cover rounded-sm" /> : initials}
    </div>
  );
}

export default function ProfilePage() {
  const { user, updateUser } = useAuthStore();
  const [form, setForm] = useState({ username: user?.username || '', email: user?.email || '' });
  const [pwForm, setPwForm] = useState({ current: '', newPw: '', confirm: '' });
  const [showPw, setShowPw] = useState(false);
  const [apiKeys, setApiKeys] = useState([]);
  const [keysLoaded, setKeysLoaded] = useState(false);
  const [savingProfile, setSavingProfile] = useState(false);
  const [savingPw, setSavingPw] = useState(false);

  const loadApiKeys = async () => {
    if (keysLoaded) return;
    try {
      const { data } = await apiClient.get('/users/api-keys');
      setApiKeys(data.apiKeys || []);
      setKeysLoaded(true);
    } catch { toast.error('Failed to load API keys'); }
  };

  const createApiKey = async () => {
    const name = prompt('API key name:');
    if (!name) return;
    try {
      const { data } = await apiClient.post('/users/api-keys', { name });
      setApiKeys(prev => [...prev, data.apiKey]);
      toast.success('API key created');
    } catch { toast.error('Failed to create API key'); }
  };

  const deleteApiKey = async (id) => {
    try {
      await apiClient.delete(`/users/api-keys/${id}`);
      setApiKeys(prev => prev.filter(k => k.id !== id));
      toast.success('API key deleted');
    } catch { toast.error('Failed to delete'); }
  };

  const saveProfile = async () => {
    setSavingProfile(true);
    try {
      const { data } = await apiClient.patch('/users/profile', form);
      updateUser(data.user);
      toast.success('Profile updated');
    } catch (e) {
      toast.error(e.response?.data?.message || 'Failed to update');
    } finally { setSavingProfile(false); }
  };

  const changePassword = async () => {
    if (pwForm.newPw !== pwForm.confirm) { toast.error('Passwords do not match'); return; }
    setSavingPw(true);
    try {
      await apiClient.patch('/users/password', { currentPassword: pwForm.current, newPassword: pwForm.newPw });
      setPwForm({ current: '', newPw: '', confirm: '' });
      toast.success('Password changed');
    } catch (e) {
      toast.error(e.response?.data?.message || 'Failed to change password');
    } finally { setSavingPw(false); }
  };

  return (
    <div className="space-y-6">
      <PageHeader title="PROFILE" subtitle="Manage your account details and API access" />

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left: Avatar + quick info */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <GlassCard className="text-center">
            <div className="flex justify-center mb-4">
              <Avatar user={user} size="lg" />
            </div>
            <h2 className="text-base font-bold font-mono text-white">{user?.username}</h2>
            <p className="text-xs text-slate-500 font-mono mt-1">{user?.email}</p>
            <span className={`inline-block mt-3 text-xs font-mono font-bold px-2.5 py-1 rounded-sm ${
              user?.role === 'admin' ? 'bg-orange-950/50 text-orange-400 border border-orange-800' : 'bg-matrix-950/50 text-matrix-400 border border-matrix-800'
            }`}>
              {(user?.role || 'user').toUpperCase()}
            </span>
            <div className="mt-5 pt-5 border-t border-cyber-border space-y-2 text-xs font-mono text-left">
              <div className="flex justify-between">
                <span className="text-slate-600">Member since</span>
                <span className="text-slate-400">{user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : '—'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Status</span>
                <span className="text-green-400">Active</span>
              </div>
            </div>
          </GlassCard>
        </motion.div>

        {/* Right: Edit forms */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="lg:col-span-2 space-y-5">
          {/* Profile form */}
          <GlassCard>
            <div className="flex items-center gap-2 mb-5">
              <User size={14} className="text-matrix-400" />
              <h2 className="text-sm font-bold font-mono text-white">PROFILE INFO</h2>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                { key: 'username', label: 'Username', placeholder: 'operator_name' },
                { key: 'email',    label: 'Email',    placeholder: 'you@matrix.io' },
              ].map(({ key, label, placeholder }) => (
                <div key={key} className="space-y-1.5">
                  <label className="text-xs text-slate-400 font-mono uppercase tracking-wider">{label}</label>
                  <input
                    value={form[key]}
                    onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))}
                    placeholder={placeholder}
                    className="w-full bg-cyber-panel border border-cyber-border rounded-sm px-3 py-2 text-sm font-mono text-white placeholder-slate-700 focus:outline-none focus:border-matrix-500 transition-all"
                  />
                </div>
              ))}
            </div>
            <Button size="sm" loading={savingProfile} onClick={saveProfile} className="mt-4">
              <Save size={14} /> Save Profile
            </Button>
          </GlassCard>

          {/* Password form */}
          <GlassCard>
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-sm font-bold font-mono text-white">CHANGE PASSWORD</h2>
              <button onClick={() => setShowPw(v => !v)} className="text-slate-500 hover:text-matrix-400">
                {showPw ? <EyeOff size={14} /> : <Eye size={14} />}
              </button>
            </div>
            <div className="space-y-3">
              {[
                { key: 'current', label: 'Current Password' },
                { key: 'newPw',   label: 'New Password' },
                { key: 'confirm', label: 'Confirm New Password' },
              ].map(({ key, label }) => (
                <div key={key} className="space-y-1.5">
                  <label className="text-xs text-slate-400 font-mono uppercase tracking-wider">{label}</label>
                  <input
                    type={showPw ? 'text' : 'password'}
                    value={pwForm[key]}
                    onChange={e => setPwForm(f => ({ ...f, [key]: e.target.value }))}
                    placeholder="••••••••"
                    className="w-full bg-cyber-panel border border-cyber-border rounded-sm px-3 py-2 text-sm font-mono text-white placeholder-slate-700 focus:outline-none focus:border-matrix-500 transition-all"
                  />
                </div>
              ))}
            </div>
            <Button size="sm" variant="secondary" loading={savingPw} onClick={changePassword} className="mt-4">
              Change Password
            </Button>
          </GlassCard>

          {/* API Keys */}
          <GlassCard>
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2">
                <Key size={14} className="text-matrix-400" />
                <h2 className="text-sm font-bold font-mono text-white">API KEYS</h2>
              </div>
              <div className="flex gap-2">
                {!keysLoaded && (
                  <Button size="sm" variant="ghost" onClick={loadApiKeys}>Load Keys</Button>
                )}
                <Button size="sm" onClick={createApiKey}>
                  <Plus size={12} /> New Key
                </Button>
              </div>
            </div>

            {keysLoaded && apiKeys.length === 0 && (
              <p className="text-xs text-slate-500 font-mono">No API keys yet.</p>
            )}
            {apiKeys.map(key => (
              <div key={key.id} className="flex items-center justify-between p-3 glass border border-cyber-border rounded-sm mb-2">
                <div>
                  <p className="text-sm font-mono text-white">{key.name}</p>
                  <p className="text-xs text-slate-600 font-mono mt-0.5">{key.key?.slice(0, 20)}•••</p>
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={() => { navigator.clipboard.writeText(key.key); toast.success('Copied!'); }}
                    className="text-slate-500 hover:text-matrix-400 transition-colors">
                    <Copy size={13} />
                  </button>
                  <button onClick={() => deleteApiKey(key.id)} className="text-slate-500 hover:text-red-400 transition-colors">
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>
            ))}
          </GlassCard>
        </motion.div>
      </div>
    </div>
  );
}
