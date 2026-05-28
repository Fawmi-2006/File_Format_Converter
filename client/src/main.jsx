import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import App from './App.jsx';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: 'rgba(6,13,20,0.95)',
            color: '#e2e8f0',
            border: '1px solid rgba(0,212,255,0.3)',
            borderRadius: '4px',
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '13px',
            backdropFilter: 'blur(12px)',
          },
          success: {
            iconTheme: { primary: '#00ff88', secondary: '#020408' },
          },
          error: {
            iconTheme: { primary: '#ff0040', secondary: '#020408' },
          },
          loading: {
            iconTheme: { primary: '#00d4ff', secondary: '#020408' },
          },
        }}
      />
    </BrowserRouter>
  </React.StrictMode>
);
