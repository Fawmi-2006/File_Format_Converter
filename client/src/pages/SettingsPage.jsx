// Settings Page — MatrixConvert
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Monitor, Bell, Zap, Shield, Save } from 'lucide-react';
import { GlassCard, Button, PageHeader } from '../components/ui/index.jsx';
import { useUIStore } from '../store/uiStore.js';
import toast from 'react-hot-toast';

function Toggle({ enabled, onChange }) {
  return (
    <button
      onClick={() => onChange(!enabled)}
      className={`relative inline-flex h-5 w-10 shrink-0 rounded-full border-2 transition-colors duration-200 focus:outline-none
        ${enabled ? 'bg-matrix-500 border-matrix-400' : 'bg-cyber-panel border-cyber-border'}`}
    >
      <span className={`pointer-events-none inline-block h-4 w-4 rounded-full bg-white shadow transition-transform duration-200
        ${enabled ? 'translate-x-5' : 'translate-x-0'}`} />
    </button>
  );
}

function Section({ icon: Icon, title, children }) {
  return (
    <GlassCard>
      <div className="flex items-center gap-2 mb-5">
        <Icon size={14} className="text-matrix-400" />
        <h2 className="text-sm font-bold font-mono text-white">{title}</h2>
      </div>
      <div className="space-y-4">{children}</div>
    </GlassCard>
  );
}

function SettingRow({ label, description, children }) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div>
        <p className="text-sm font-mono text-slate-200">{label}</p>
        {description && <p className="text-xs font-mono text-slate-600 mt-0.5">{description}</p>}
      </div>
      <div className="shrink-0">{children}</div>
    </div>
  );
}

export default function SettingsPage() {
  const { matrixRainActive: matrixRainEnabled, toggleMatrixRain, sidebarCollapsed } = useUIStore();
  const [notifs, setNotifs] = useState({ conversionComplete: true, conversionFailed: true, weeklyReport: false });
  const [perf, setPerf] = useState({ autoRetry: true, compressOutput: false, keepOriginal: true });

  const saveSettings = () => toast.success('Settings saved');

  return (
    <div className="space-y-6">
      <PageHeader title="SETTINGS" subtitle="Configure your MatrixConvert experience" />

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Appearance */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <Section icon={Monitor} title="APPEARANCE">
            <SettingRow label="Matrix Rain" description="Animated digital rain background effect">
              <Toggle enabled={matrixRainEnabled} onChange={toggleMatrixRain} />
            </SettingRow>
            <div className="pt-2 border-t border-cyber-border/50">
              <p className="text-xs font-mono text-slate-600 mb-3">THEME</p>
              <div className="grid grid-cols-3 gap-2">
                {['Cyber Dark', 'Matrix Green', 'Neon Blue'].map((t, i) => (
                  <button key={t} className={`p-2.5 text-xs font-mono rounded-sm border transition-all
                    ${i === 0 ? 'border-matrix-500 text-matrix-400 bg-matrix-950/30' : 'border-cyber-border text-slate-600 hover:border-matrix-700'}`}>
                    {t}
                  </button>
                ))}
              </div>
            </div>
          </Section>
        </motion.div>

        {/* Notifications */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <Section icon={Bell} title="NOTIFICATIONS">
            <SettingRow label="Conversion Complete" description="Notify when a conversion finishes">
              <Toggle enabled={notifs.conversionComplete} onChange={v => setNotifs(n => ({ ...n, conversionComplete: v }))} />
            </SettingRow>
            <SettingRow label="Conversion Failed" description="Notify when a conversion fails">
              <Toggle enabled={notifs.conversionFailed} onChange={v => setNotifs(n => ({ ...n, conversionFailed: v }))} />
            </SettingRow>
            <SettingRow label="Weekly Report" description="Summary of your weekly usage">
              <Toggle enabled={notifs.weeklyReport} onChange={v => setNotifs(n => ({ ...n, weeklyReport: v }))} />
            </SettingRow>
          </Section>
        </motion.div>

        {/* Performance */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <Section icon={Zap} title="CONVERSION">
            <SettingRow label="Auto Retry" description="Automatically retry failed conversions once">
              <Toggle enabled={perf.autoRetry} onChange={v => setPerf(p => ({ ...p, autoRetry: v }))} />
            </SettingRow>
            <SettingRow label="Compress Output" description="Reduce output file size when possible">
              <Toggle enabled={perf.compressOutput} onChange={v => setPerf(p => ({ ...p, compressOutput: v }))} />
            </SettingRow>
            <SettingRow label="Keep Original" description="Store original files alongside converted">
              <Toggle enabled={perf.keepOriginal} onChange={v => setPerf(p => ({ ...p, keepOriginal: v }))} />
            </SettingRow>
          </Section>
        </motion.div>

        {/* Security */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <Section icon={Shield} title="PRIVACY & SECURITY">
            <SettingRow label="File Retention" description="Auto-delete converted files after:">
              <select className="bg-cyber-panel border border-cyber-border rounded-sm px-3 py-1.5 text-xs font-mono text-white focus:outline-none focus:border-matrix-500">
                <option value="24">24 hours</option>
                <option value="48">48 hours</option>
                <option value="168">7 days</option>
              </select>
            </SettingRow>
            <div className="pt-3 border-t border-cyber-border/50">
              <p className="text-xs font-mono text-slate-600 mb-2">DANGER ZONE</p>
              <button className="text-xs font-mono text-red-500 border border-red-900/50 px-3 py-2 rounded-sm hover:border-red-700 hover:bg-red-950/20 transition-all">
                Delete All Conversion History
              </button>
            </div>
          </Section>
        </motion.div>
      </div>

      <div className="flex justify-end">
        <Button onClick={saveSettings}>
          <Save size={16} /> Save Settings
        </Button>
      </div>
    </div>
  );
}
