// AI Recommendations Page — MatrixConvert
import { motion } from 'framer-motion';
import { Zap, TrendingUp, Star, ArrowRight, Brain } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useConversionStore } from '../store/conversionStore.js';
import { GlassCard, PageHeader } from '../components/ui/index.jsx';

const SUGGESTIONS = [
  {
    title: 'PDF → DOCX', description: 'Most popular conversion — edit your PDF in Word.',
    tag: 'Most Used', color: 'text-matrix-400', icon: '📄',
    from: 'pdf', to: 'docx',
  },
  {
    title: 'PNG → WebP', description: 'Reduce image size by up to 35% with WebP format.',
    tag: 'Recommended', color: 'text-green-400', icon: '🖼️',
    from: 'png', to: 'webp',
  },
  {
    title: 'CSV → JSON', description: 'Transform your spreadsheet data for APIs and apps.',
    tag: 'Developer Pick', color: 'text-blue-400', icon: '💾',
    from: 'csv', to: 'json',
  },
  {
    title: 'DOCX → PDF', description: 'Create a universal PDF from your Word document.',
    tag: 'Business', color: 'text-orange-400', icon: '📎',
    from: 'docx', to: 'pdf',
  },
  {
    title: 'JSON → XML', description: 'Export JSON data to XML for legacy system integration.',
    tag: 'Integration', color: 'text-purple-400', icon: '🔌',
    from: 'json', to: 'xml',
  },
  {
    title: 'XLSX → CSV', description: 'Strip formatting and export clean tabular data.',
    tag: 'Data', color: 'text-yellow-400', icon: '📊',
    from: 'xlsx', to: 'csv',
  },
];

const TIPS = [
  { title: 'Batch Process Similar Files', body: 'Group files by format before converting — use Batch mode to save time on repetitive tasks.', icon: Zap },
  { title: 'WebP for Web Images',         body: 'Always convert images to WebP before uploading to your website. Saves bandwidth, improves load times.', icon: TrendingUp },
  { title: 'Markdown to HTML',            body: 'Writing docs? Convert your Markdown to HTML instantly and embed it in any website.', icon: Star },
];

export default function AiPage() {
  const { conversions } = useConversionStore();

  // Derive most used format pair from history
  const pairCounts = {};
  conversions.forEach(c => {
    const pair = `${c.sourceFormat}→${c.targetFormat}`;
    pairCounts[pair] = (pairCounts[pair] || 0) + 1;
  });
  const topPair = Object.entries(pairCounts).sort((a, b) => b[1] - a[1])[0];

  return (
    <div className="space-y-8">
      <PageHeader title="AI RECOMMENDATIONS" subtitle="Smart conversion suggestions based on your usage patterns" />

      {/* Personalized insight */}
      {topPair && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <GlassCard className="border border-matrix-800" style={{ boxShadow: '0 0 30px rgba(0,212,255,0.08)' }}>
            <div className="flex items-center gap-3 mb-3">
              <Brain size={18} className="text-matrix-400" />
              <h2 className="text-sm font-bold font-mono text-white">YOUR TOP CONVERSION</h2>
              <span className="text-xs font-mono text-matrix-600 px-2 py-0.5 glass border border-matrix-900 rounded-sm">PERSONALIZED</span>
            </div>
            <p className="text-sm text-slate-300 font-mono">
              You've used <span className="text-matrix-400 font-bold">{topPair[0].replace('→', ' → ').toUpperCase()}</span> conversion{' '}
              <span className="text-white font-bold">{topPair[1]} times</span>. It's your most-used workflow.
            </p>
            <Link to="/convert" className="inline-flex items-center gap-2 mt-4 text-xs text-matrix-400 hover:text-matrix-300 font-mono transition-colors">
              <Zap size={12} /> Convert again <ArrowRight size={12} />
            </Link>
          </GlassCard>
        </motion.div>
      )}

      {/* Suggestions grid */}
      <div>
        <h2 className="text-xs text-slate-500 font-mono uppercase tracking-widest mb-4">POPULAR CONVERSIONS</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {SUGGESTIONS.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 }}
              whileHover={{ y: -3 }}
            >
              <GlassCard className="h-full border border-cyber-border hover:border-matrix-700 transition-all group">
                <div className="flex items-start justify-between mb-3">
                  <span className="text-2xl">{s.icon}</span>
                  <span className={`text-xs font-mono font-bold px-2 py-0.5 glass border border-cyber-border rounded-sm ${s.color}`}>
                    {s.tag}
                  </span>
                </div>
                <h3 className={`text-base font-black font-mono mb-2 ${s.color}`}>{s.title}</h3>
                <p className="text-xs text-slate-500 font-mono leading-relaxed mb-4">{s.description}</p>
                <Link
                  to="/convert"
                  className="inline-flex items-center gap-1.5 text-xs text-matrix-600 hover:text-matrix-400 font-mono transition-colors group-hover:text-matrix-400"
                >
                  Try this conversion <ArrowRight size={11} />
                </Link>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Tips */}
      <div>
        <h2 className="text-xs text-slate-500 font-mono uppercase tracking-widest mb-4">PRO TIPS</h2>
        <div className="grid sm:grid-cols-3 gap-4">
          {TIPS.map((tip, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + i * 0.1 }}
            >
              <GlassCard>
                <tip.icon size={18} className="text-matrix-400 mb-3" />
                <h3 className="text-sm font-bold font-mono text-white mb-2">{tip.title}</h3>
                <p className="text-xs text-slate-500 font-mono leading-relaxed">{tip.body}</p>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
