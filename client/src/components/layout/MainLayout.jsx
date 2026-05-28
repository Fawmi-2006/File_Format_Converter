// Main Layout — MatrixConvert
import { Outlet } from 'react-router-dom';
import { useUIStore } from '../../store/uiStore.js';
import Sidebar from './Sidebar.jsx';
import TopBar from './TopBar.jsx';
import MatrixRain from '../animations/MatrixRain.jsx';

export default function MainLayout() {
  const { matrixRainActive, sidebarCollapsed } = useUIStore();

  return (
    <div className="min-h-screen bg-cyber-bg relative overflow-hidden">
      {/* Matrix Rain Background */}
      {matrixRainActive && <MatrixRain opacity={0.35} speed={0.8} density={0.6} />}

      {/* Cyber grid overlay */}
      <div className="fixed inset-0 bg-grid pointer-events-none" style={{ zIndex: 1 }} />

      {/* Gradient vignette */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          zIndex: 1,
          background: 'radial-gradient(ellipse at center, transparent 40%, rgba(2,4,8,0.6) 100%)',
        }}
      />

      {/* Sidebar */}
      <Sidebar />

      {/* Main content area */}
      <div
        className="flex flex-col min-h-screen transition-all duration-300"
        style={{
          marginLeft: sidebarCollapsed ? '4rem' : '16rem',
          position: 'relative',
          zIndex: 10,
        }}
      >
        <TopBar />
        <main className="flex-1 p-6 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
