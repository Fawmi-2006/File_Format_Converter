// Dashboard Page — MatrixConvert
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { Zap, FileText, CheckCircle, XCircle, Clock, TrendingUp, Download, Plus } from 'lucide-react';
import { useConversionStore } from '../store/conversionStore.js';
import { useAuthStore } from '../store/authStore.js';
import { GlassCard, StatCard, Badge, Spinner, PageHeader } from '../components/ui/index.jsx';

const chartData = [
  { day: 'Mon', conversions: 4 }, { day: 'Tue', conversions: 12 },
  { day: 'Wed', conversions: 8 },  { day: 'Thu', conversions: 20 },
  { day: 'Fri', conversions: 15 }, { day: 'Sat', conversions: 6 },
  { day: 'Sun', conversions: 10 },
];

const fadeInUp = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } };
const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };

function CustomTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="glass-strong border border-matrix-800 rounded-sm px-3 py-2 text-xs font-mono">
      <span className="text-matrix-400">{payload[0].value} conversions</span>
    </div>
  );
}

export default function DashboardPage() {
  const { user } = useAuthStore();
  const { conversions, isLoading, fetchConversions } = useConversionStore();

  useEffect(() => { fetchConversions({ page: 1, limit: 5 }); }, [fetchConversions]);

  const stats = {
    total: conversions.length,
    completed: conversions.filter(c => c.status === 'completed').length,
    failed: conversions.filter(c => c.status === 'failed').length,
    processing: conversions.filter(c => c.status === 'processing').length,
  };

  return (
    <div className="space-y-8">
      <PageHeader
        title={`WELCOME BACK, ${(user?.username || 'OPERATOR').toUpperCase()}`}
        subtitle="System status: all nodes operational"
        action={
          <Link to="/convert" className="btn-cyber-primary text-sm font-mono font-bold px-5 py-2.5 flex items-center gap-2">
            <Plus size={16} /> New Conversion
          </Link>
        }
      />

      {/* Stat Cards */}
      <motion.div variants={stagger} initial="hidden" animate="show" className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <motion.div variants={fadeInUp}>
          <StatCard title="Total Conversions" value={stats.total} icon={FileText} iconColor="text-matrix-400" />
        </motion.div>
        <motion.div variants={fadeInUp}>
          <StatCard title="Completed" value={stats.completed} icon={CheckCircle} iconColor="text-green-400" />
        </motion.div>
        <motion.div variants={fadeInUp}>
          <StatCard title="Failed" value={stats.failed} icon={XCircle} iconColor="text-red-400" />
        </motion.div>
        <motion.div variants={fadeInUp}>
          <StatCard title="Processing" value={stats.processing} icon={Clock} iconColor="text-yellow-400" />
        </motion.div>
      </motion.div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="lg:col-span-2"
        >
          <GlassCard>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-sm font-bold font-mono text-white">CONVERSION ACTIVITY</h2>
                <p className="text-xs text-slate-500 font-mono mt-0.5">Last 7 days</p>
              </div>
              <TrendingUp size={16} className="text-matrix-500" />
            </div>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#00d4ff" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#00d4ff" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="day" tick={{ fontSize: 10, fill: '#4a6a8a', fontFamily: 'monospace' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 10, fill: '#4a6a8a', fontFamily: 'monospace' }} axisLine={false} tickLine={false} width={30} />
                  <Tooltip content={<CustomTooltip />} />
                  <Area type="monotone" dataKey="conversions" stroke="#00d4ff" strokeWidth={2} fill="url(#grad)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>
        </motion.div>

        {/* Quick Actions */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
          <GlassCard>
            <h2 className="text-sm font-bold font-mono text-white mb-5">QUICK ACTIONS</h2>
            <div className="space-y-3">
              {[
                { to: '/convert', label: 'Convert a File', icon: Zap, color: 'text-matrix-400' },
                { to: '/batch',   label: 'Batch Convert',  icon: FileText, color: 'text-purple-400' },
                { to: '/history', label: 'View History',   icon: Clock, color: 'text-blue-400' },
                { to: '/ai',      label: 'AI Suggestions', icon: TrendingUp, color: 'text-orange-400' },
              ].map(({ to, label, icon: Icon, color }) => (
                <Link
                  key={to} to={to}
                  className="flex items-center gap-3 p-3 glass border border-cyber-border rounded-sm hover:border-matrix-600 transition-all group"
                >
                  <Icon size={16} className={`${color} group-hover:scale-110 transition-transform`} />
                  <span className="text-sm text-slate-300 font-mono group-hover:text-white transition-colors">{label}</span>
                </Link>
              ))}
            </div>
          </GlassCard>
        </motion.div>
      </div>

      {/* Recent conversions */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
        <GlassCard>
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-sm font-bold font-mono text-white">RECENT CONVERSIONS</h2>
            <Link to="/history" className="text-xs text-matrix-400 hover:text-matrix-300 font-mono transition-colors">
              View All →
            </Link>
          </div>

          {isLoading ? (
            <div className="flex justify-center py-12"><Spinner /></div>
          ) : conversions.length === 0 ? (
            <div className="text-center py-12">
              <FileText size={32} className="text-matrix-900 mx-auto mb-3" />
              <p className="text-sm text-slate-500 font-mono">No conversions yet.</p>
              <Link to="/convert" className="mt-3 inline-block text-xs text-matrix-400 font-mono hover:text-matrix-300">
                Start your first conversion →
              </Link>
            </div>
          ) : (
            <div className="space-y-2">
              {conversions.slice(0, 5).map((c) => (
                <div
                  key={c.id}
                  className="flex items-center justify-between p-3 glass border border-cyber-border rounded-sm hover:border-matrix-800 transition-all"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="flex gap-1.5 shrink-0">
                      <span className="text-xs font-mono font-bold text-orange-400 bg-orange-950/30 border border-orange-900/50 px-1.5 py-0.5 rounded-sm">
                        {c.sourceFormat?.toUpperCase()}
                      </span>
                      <span className="text-xs text-matrix-700 font-mono self-center">→</span>
                      <span className="text-xs font-mono font-bold text-matrix-400 bg-matrix-950/50 border border-matrix-900/50 px-1.5 py-0.5 rounded-sm">
                        {c.targetFormat?.toUpperCase()}
                      </span>
                    </div>
                    <span className="text-xs text-slate-400 font-mono truncate">{c.originalFileName}</span>
                  </div>
                  <div className="flex items-center gap-3 shrink-0 ml-3">
                    <Badge status={c.status} />
                    {c.status === 'completed' && (
                      <a
                        href={`/api/conversions/${c.id}/download`}
                        className="text-matrix-600 hover:text-matrix-400 transition-colors"
                        title="Download"
                      >
                        <Download size={14} />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </GlassCard>
      </motion.div>
    </div>
  );
}
