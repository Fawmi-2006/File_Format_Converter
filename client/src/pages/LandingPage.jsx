// Landing Page — MatrixConvert
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  FileInput, Zap, Shield, Globe, ArrowRight, ChevronRight,
  FileText, Image, Music, Video, Archive, Code, Star, Users, Activity
} from 'lucide-react';
import MatrixRain from '../components/animations/MatrixRain.jsx';
import FloatingParticles from '../components/animations/FloatingParticles.jsx';

const FEATURES = [
  { icon: FileText,  title: 'Document Converter',  desc: 'PDF, DOCX, TXT, HTML, XLSX — convert any document format instantly.', color: 'text-matrix-400' },
  { icon: Image,     title: 'Image Converter',      desc: 'JPG, PNG, WebP, SVG, TIFF, HEIC — professional image conversion.', color: 'text-purple-400' },
  { icon: Music,     title: 'Audio Converter',      desc: 'MP3, WAV, OGG, FLAC, AAC — crystal-clear audio format conversion.', color: 'text-green-400' },
  { icon: Video,     title: 'Video Converter',      desc: 'MP4, AVI, MKV, MOV, WebM — lightning-fast video processing.', color: 'text-orange-400' },
  { icon: Archive,   title: 'Archive Tools',        desc: 'ZIP compression and extraction with lightning efficiency.', color: 'text-pink-400' },
  { icon: Code,      title: 'Data Formats',         desc: 'JSON, CSV, XML — seamless data transformation for developers.', color: 'text-yellow-400' },
  { icon: Zap,       title: 'Batch Processing',     desc: 'Convert hundreds of files simultaneously with queue management.', color: 'text-matrix-400' },
  { icon: Shield,    title: 'Secure & Private',     desc: 'Files encrypted in transit. Auto-deleted after 24 hours.', color: 'text-red-400' },
];

const CONVERSIONS_SHOWCASE = [
  { from: 'PDF', to: 'DOCX' }, { from: 'JPG', to: 'PNG' }, { from: 'MP4', to: 'MP3' },
  { from: 'XLSX', to: 'CSV' }, { from: 'DOCX', to: 'PDF' }, { from: 'SVG', to: 'PNG' },
  { from: 'JSON', to: 'CSV' }, { from: 'WAV', to: 'MP3' },
];

const STATS = [
  { value: '50+',   label: 'Supported Formats',    icon: Globe },
  { value: '99.9%', label: 'Uptime SLA',           icon: Activity },
  { value: '2M+',   label: 'Conversions Monthly',  icon: Zap },
  { value: '120+',  label: 'Countries Served',      icon: Users },
];

const TESTIMONIALS = [
  { name: 'Alex Chen', role: 'Full Stack Developer', text: 'MatrixConvert replaced 5 different tools for me. The batch conversion feature alone saves me hours every week.', rating: 5 },
  { name: 'Sarah Kim', role: 'Data Analyst', text: 'The JSON to CSV and XML to JSON converters are flawless. The cyberpunk UI is just chef\'s kiss.', rating: 5 },
  { name: 'Marcus Webb', role: 'Digital Artist', text: 'Best image converter I\'ve used. Supports HEIC and WebP right out of the box. Incredibly fast.', rating: 5 },
];

const PRICING = [
  {
    name: 'Free',
    price: '$0',
    period: '/forever',
    features: ['50 conversions/month', 'Max 25MB per file', 'Basic formats', '24h file storage'],
    cta: 'Start Free',
    highlight: false,
  },
  {
    name: 'Pro',
    price: '$9',
    period: '/month',
    features: ['Unlimited conversions', 'Max 500MB per file', 'All formats', '7-day storage', 'Batch processing', 'Priority queue', 'API access'],
    cta: 'Get Pro',
    highlight: true,
  },
  {
    name: 'Enterprise',
    price: '$49',
    period: '/month',
    features: ['Everything in Pro', 'Unlimited file size', '30-day storage', 'Dedicated support', 'SLA guarantee', 'Custom integrations', 'Admin panel'],
    cta: 'Contact Sales',
    highlight: false,
  },
];

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0 },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-cyber-bg relative overflow-x-hidden">
      {/* Background */}
      <MatrixRain opacity={0.6} speed={1} density={0.8} />
      <FloatingParticles count={25} />
      <div className="fixed inset-0 bg-grid pointer-events-none" style={{ zIndex: 1 }} />
      <div className="fixed inset-0 pointer-events-none" style={{
        zIndex: 1,
        background: 'radial-gradient(ellipse at 50% 0%, rgba(0,102,255,0.15) 0%, transparent 60%)',
      }} />

      <div className="relative z-10">
        {/* ─── Navbar ───────────────────────────────────────────── */}
        <nav className="glass-strong border-b border-cyber-border px-6 py-4 flex items-center justify-between sticky top-0 z-50">
          <Link to="/" className="text-xl font-black tracking-widest">
            <span className="gradient-text">MATRIX</span>
            <span className="text-white">CONVERT</span>
          </Link>
          <div className="flex items-center gap-4">
            <Link to="/convert" className="text-sm text-slate-400 hover:text-matrix-400 font-mono transition-colors hidden sm:block">
              Try Free
            </Link>
            <Link to="/login" className="text-sm text-slate-400 hover:text-matrix-400 font-mono transition-colors">
              Sign In
            </Link>
            <Link to="/register" className="px-4 py-2 text-sm font-mono font-bold text-black bg-gradient-to-r from-matrix-400 to-blue-500 rounded-sm hover:from-matrix-300 hover:to-blue-400 transition-all shadow-neon-sm hover:shadow-neon-md">
              Get Started
            </Link>
          </div>
        </nav>

        {/* ─── Hero ──────────────────────────────────────────────── */}
        <section className="px-6 py-24 text-center max-w-6xl mx-auto">
          <motion.div initial="hidden" animate="show" variants={stagger}>
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-3 py-1 glass border border-matrix-800 rounded-full text-xs font-mono text-matrix-400 mb-8">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              Universal File Conversion Platform — v1.0
            </motion.div>

            <motion.h1 variants={fadeInUp} className="text-5xl sm:text-7xl lg:text-8xl font-black font-mono mb-6 leading-none tracking-tight">
              <span className="gradient-text">CONVERT</span>
              <br />
              <span className="text-white">ANYTHING.</span>
              <br />
              <span className="text-matrix-700">INSTANTLY.</span>
            </motion.h1>

            <motion.p variants={fadeInUp} className="text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto mb-10 font-mono leading-relaxed">
              The most powerful universal file converter in the galaxy.
              <span className="text-matrix-400"> 50+ formats</span> · Real-time conversion ·
              <span className="text-matrix-400"> Batch processing</span> · API access.
            </motion.p>

            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                to="/convert"
                className="group flex items-center gap-2 px-8 py-4 font-mono font-bold text-black bg-gradient-to-r from-matrix-400 to-blue-500 rounded-sm hover:from-matrix-300 hover:to-blue-400 transition-all shadow-neon-md hover:shadow-neon-lg text-sm tracking-widest uppercase"
              >
                <Zap size={18} />
                Start Converting
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/register"
                className="flex items-center gap-2 px-8 py-4 font-mono text-sm text-matrix-400 border border-matrix-700 rounded-sm hover:border-matrix-500 hover:bg-matrix-950/50 transition-all tracking-widest uppercase"
              >
                Create Free Account
                <ChevronRight size={16} />
              </Link>
            </motion.div>
          </motion.div>

          {/* Conversion showcase ticker */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="mt-16 flex flex-wrap gap-3 justify-center"
          >
            {CONVERSIONS_SHOWCASE.map((c, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.9 + i * 0.05 }}
                className="flex items-center gap-2 px-4 py-2 glass border border-cyber-border rounded-sm text-sm font-mono hover:border-matrix-600 transition-all group cursor-default"
              >
                <span className="text-orange-400 font-bold">{c.from}</span>
                <ArrowRight size={12} className="text-matrix-600 group-hover:text-matrix-400 transition-colors" />
                <span className="text-matrix-400 font-bold">{c.to}</span>
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* ─── Stats ─────────────────────────────────────────────── */}
        <section className="py-16 border-y border-cyber-border glass">
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {STATS.map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="text-center"
                >
                  <stat.icon size={24} className="text-matrix-500 mx-auto mb-3" />
                  <div className="text-4xl font-black font-mono gradient-text mb-1">{stat.value}</div>
                  <div className="text-xs text-slate-500 font-mono uppercase tracking-widest">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── Features ──────────────────────────────────────────── */}
        <section className="py-24 px-6 max-w-6xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={stagger}
            className="text-center mb-16"
          >
            <motion.p variants={fadeInUp} className="text-xs text-matrix-500 font-mono uppercase tracking-widest mb-3">
              — CAPABILITIES —
            </motion.p>
            <motion.h2 variants={fadeInUp} className="text-4xl font-black font-mono gradient-text mb-4">
              Every Format. Every Time.
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-slate-400 max-w-xl mx-auto font-mono text-sm">
              Professional-grade conversion tools for every file type you'll ever encounter.
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={stagger}
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4"
          >
            {FEATURES.map((feat, i) => (
              <motion.div
                key={i}
                variants={fadeInUp}
                whileHover={{ y: -4, scale: 1.02 }}
                className="glass border border-cyber-border p-5 rounded-sm group hover:border-matrix-700 transition-all duration-200 relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-matrix-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <feat.icon size={24} className={`${feat.color} mb-4`} />
                <h3 className="font-bold text-sm text-white mb-2 font-mono">{feat.title}</h3>
                <p className="text-xs text-slate-500 leading-relaxed font-mono">{feat.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* ─── Interactive Demo ───────────────────────────────────── */}
        <section className="py-20 px-6 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="glass-strong border border-matrix-800 rounded-sm p-8 text-center"
            style={{ boxShadow: '0 0 50px rgba(0,212,255,0.1)' }}
          >
            <div className="flex items-center gap-2 mb-6 justify-center">
              <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
              <div className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
              <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
              <span className="ml-3 text-xs text-matrix-600 font-mono">matrixconvert.io/convert</span>
            </div>

            <div className="font-mono text-sm text-left space-y-2 mb-8">
              <div className="text-slate-500">$ matrixconvert init</div>
              <div className="text-matrix-400">▶ System online... <span className="text-green-400">OK</span></div>
              <div className="text-slate-500">$ matrixconvert convert document.pdf --to docx</div>
              <div className="text-matrix-300">▶ Analyzing file... <span className="text-matrix-400">PDF detected (2.3MB)</span></div>
              <div className="text-matrix-300">▶ Converting... <span className="animate-pulse text-blue-400">████████░░</span> 80%</div>
              <div className="text-green-400">✓ Conversion complete: document.docx (1.8MB)</div>
              <div className="text-green-400">✓ Download ready: <span className="underline cursor-pointer hover:text-matrix-300">https://matrixconvert.io/dl/abc123</span></div>
            </div>

            <Link to="/convert" className="inline-flex items-center gap-2 px-6 py-3 font-mono text-sm font-bold text-black bg-gradient-to-r from-matrix-400 to-blue-500 rounded-sm hover:from-matrix-300 hover:to-blue-400 transition-all shadow-neon-sm">
              <Zap size={16} /> Try It Now — It's Free
            </Link>
          </motion.div>
        </section>

        {/* ─── Testimonials ──────────────────────────────────────── */}
        <section className="py-24 px-6 max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs text-matrix-500 font-mono uppercase tracking-widest mb-3">— TESTIMONIALS —</p>
            <h2 className="text-4xl font-black font-mono gradient-text">Loved by Developers</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass border border-cyber-border p-6 rounded-sm"
              >
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} size={14} className="text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-sm text-slate-300 font-mono leading-relaxed mb-5 italic">"{t.text}"</p>
                <div>
                  <p className="text-sm font-bold text-white font-mono">{t.name}</p>
                  <p className="text-xs text-matrix-600 font-mono">{t.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ─── Pricing ───────────────────────────────────────────── */}
        <section className="py-24 px-6 max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs text-matrix-500 font-mono uppercase tracking-widest mb-3">— PRICING —</p>
            <h2 className="text-4xl font-black font-mono gradient-text">Simple, Transparent Pricing</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {PRICING.map((plan, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -4 }}
                className={`glass p-6 rounded-sm relative overflow-hidden ${plan.highlight ? 'border border-matrix-500' : 'border border-cyber-border'}`}
                style={plan.highlight ? { boxShadow: '0 0 40px rgba(0,212,255,0.2)' } : {}}
              >
                {plan.highlight && (
                  <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-matrix-500 via-blue-500 to-purple-500" />
                )}
                {plan.highlight && (
                  <div className="absolute top-3 right-3 text-xs font-mono font-bold text-black bg-gradient-to-r from-matrix-400 to-blue-500 px-2 py-0.5 rounded-sm">
                    POPULAR
                  </div>
                )}

                <h3 className="text-lg font-black font-mono text-white mb-2">{plan.name}</h3>
                <div className="flex items-baseline gap-1 mb-6">
                  <span className="text-4xl font-black font-mono gradient-text">{plan.price}</span>
                  <span className="text-sm text-slate-500 font-mono">{plan.period}</span>
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((f, j) => (
                    <li key={j} className="flex items-center gap-2 text-sm font-mono text-slate-300">
                      <span className="text-green-400 text-xs">✓</span> {f}
                    </li>
                  ))}
                </ul>

                <Link
                  to="/register"
                  className={`block text-center py-3 font-mono font-bold text-sm rounded-sm transition-all ${
                    plan.highlight
                      ? 'bg-gradient-to-r from-matrix-400 to-blue-500 text-black hover:from-matrix-300 hover:to-blue-400 shadow-neon-sm'
                      : 'border border-matrix-700 text-matrix-400 hover:border-matrix-500 hover:bg-matrix-950/50'
                  }`}
                >
                  {plan.cta}
                </Link>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ─── CTA ───────────────────────────────────────────────── */}
        <section className="py-20 px-6 text-center relative">
          <div className="absolute inset-0 pointer-events-none" style={{
            background: 'radial-gradient(ellipse at center, rgba(0,102,255,0.15) 0%, transparent 70%)',
          }} />
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto relative z-10"
          >
            <h2 className="text-5xl font-black font-mono gradient-text mb-6 leading-tight">
              READY TO<br />CONVERT THE WORLD?
            </h2>
            <p className="text-slate-400 font-mono mb-8 text-sm">
              Join thousands of developers, designers, and data analysts who trust MatrixConvert.
            </p>
            <Link
              to="/register"
              className="inline-flex items-center gap-3 px-10 py-5 font-mono font-black text-black bg-gradient-to-r from-matrix-400 to-blue-500 rounded-sm hover:from-matrix-300 hover:to-blue-400 transition-all shadow-neon-lg hover:scale-105 text-sm tracking-widest uppercase"
            >
              <Zap size={20} />
              Create Free Account
              <ArrowRight size={18} />
            </Link>
          </motion.div>
        </section>

        {/* ─── Footer ────────────────────────────────────────────── */}
        <footer className="glass-strong border-t border-cyber-border px-6 py-12">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-start gap-8 mb-8">
              <div>
                <div className="text-xl font-black tracking-widest mb-3">
                  <span className="gradient-text">MATRIX</span>
                  <span className="text-white">CONVERT</span>
                </div>
                <p className="text-sm text-slate-500 font-mono max-w-xs">
                  Universal file conversion platform for the modern developer.
                </p>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 text-sm font-mono">
                <div>
                  <p className="text-matrix-500 mb-3 text-xs uppercase tracking-widest">Product</p>
                  <div className="space-y-2 text-slate-500">
                    <Link to="/convert" className="block hover:text-matrix-400 transition-colors">Converter</Link>
                    <Link to="/register" className="block hover:text-matrix-400 transition-colors">Sign Up</Link>
                    <Link to="/login" className="block hover:text-matrix-400 transition-colors">Login</Link>
                  </div>
                </div>
                <div>
                  <p className="text-matrix-500 mb-3 text-xs uppercase tracking-widest">Docs</p>
                  <div className="space-y-2 text-slate-500">
                    <a href="#" className="block hover:text-matrix-400 transition-colors">API Docs</a>
                    <a href="#" className="block hover:text-matrix-400 transition-colors">Formats</a>
                    <a href="#" className="block hover:text-matrix-400 transition-colors">Status</a>
                  </div>
                </div>
                <div>
                  <p className="text-matrix-500 mb-3 text-xs uppercase tracking-widest">Legal</p>
                  <div className="space-y-2 text-slate-500">
                    <a href="#" className="block hover:text-matrix-400 transition-colors">Privacy</a>
                    <a href="#" className="block hover:text-matrix-400 transition-colors">Terms</a>
                  </div>
                </div>
              </div>
            </div>
            <div className="border-t border-cyber-border pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
              <p className="text-xs text-slate-600 font-mono">© 2024 MatrixConvert. All rights reserved.</p>
              <div className="flex items-center gap-1 text-xs text-matrix-700 font-mono">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
                All systems operational
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
