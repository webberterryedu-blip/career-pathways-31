import { createRoot } from 'react-dom/client'
import React from 'react'
import App from './App'
import './index.css'
import '@/styles/responsive.css'
import '@/styles/page-shell.css'
import i18n from '@/i18n'
import { ErrorBoundary } from '@/components/ErrorBoundary';
import SafeAreaLayout from "@/layouts/SafeAreaLayout";
import { DensityProvider } from "@/contexts/DensityContext";
import { monitorWebVitals, analyzeBundle } from './config/performance';

// Create root only once
let root: ReturnType<typeof createRoot> | null = null;

// Função para renderizar a aplicação após i18n estar pronto
const renderApp = () => {
  if (!root) {
    const container = document.getElementById("root");
    if (!container) return;
    root = createRoot(container);
  }
  
  root.render(
    <React.StrictMode>
      <ErrorBoundary>
        <DensityProvider>
          <SafeAreaLayout>
            <App />
          </SafeAreaLayout>
        </DensityProvider>
      </ErrorBoundary>
    </React.StrictMode>
  );
};

// Verificar se i18n já está inicializado
if (i18n.isInitialized) {
  renderApp();
} else {
  // Adicionar listener para quando i18n estiver pronto
  i18n.on('initialized', () => {
    console.log('🌐 i18n initialized, rendering app');
    renderApp();
  });
  
  // Fallback: se após 2 segundos i18n ainda não estiver pronto, renderizar mesmo assim
  setTimeout(() => {
    if (!i18n.isInitialized) {
      console.warn('🌐 i18n initialization timeout, rendering app anyway');
      renderApp();
    }
  }, 2000);
}

// 🚀 Performance Monitoring
if (import.meta.env.DEV) {
  monitorWebVitals();
  
  // 📊 Bundle Analysis após carregamento
  window.addEventListener('load', () => {
    setTimeout(analyzeBundle, 1000);
  });
}
