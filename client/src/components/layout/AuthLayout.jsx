// Auth Layout — MatrixConvert
import { Outlet, Link } from 'react-router-dom';
import MatrixRain from '../animations/MatrixRain.jsx';
import FloatingParticles from '../animations/FloatingParticles.jsx';

export default function AuthLayout() {
  return (
    <div className="min-h-screen bg-cyber-bg flex items-center justify-center relative overflow-hidden">
      <MatrixRain opacity={0.5} speed={1} density={0.8} />
      <FloatingParticles count={30} />

      {/* Cyber grid */}
      <div className="fixed inset-0 bg-grid pointer-events-none" style={{ zIndex: 1 }} />

      {/* Glow orbs */}
      <div className="fixed top-1/4 left-1/4 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(0,102,255,0.12) 0%, transparent 70%)', zIndex: 1 }} />
      <div className="fixed bottom-1/4 right-1/4 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(155,89,255,0.1) 0%, transparent 70%)', zIndex: 1 }} />

      <div className="relative z-10 w-full max-w-md px-4">
        {/* Logo */}
        <Link to="/" className="flex items-center justify-center mb-8 group">
          <span className="text-3xl font-black tracking-widest gradient-text group-hover:scale-105 transition-transform">
            MATRIX<span className="text-white">CONVERT</span>
          </span>
        </Link>

        <Outlet />

        <p className="text-center mt-6 text-xs text-matrix-700 font-mono">
          © 2024 MatrixConvert — Universal File Conversion Platform
        </p>
      </div>
    </div>
  );
}
