import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import { visualizer } from 'rollup-plugin-visualizer'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    // 📊 Bundle Analyzer
    visualizer({
      filename: 'dist/stats.html',
      open: true,
      gzipSize: true,
      brotliSize: true,
    }),

  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    // 🎯 Target otimizado
    target: 'esnext',
    minify: 'esbuild',
    rollupOptions: {
      output: {
        // 📦 Code splitting otimizado
        manualChunks: {
          vendor: ['react', 'react-dom'],
          ui: [
            '@radix-ui/react-tabs',
            '@radix-ui/react-dialog',
            '@radix-ui/react-dropdown-menu',
            '@radix-ui/react-tooltip',
          ],
          supabase: ['@supabase/supabase-js'],
          utils: ['lucide-react', 'clsx', 'tailwind-merge'],
          charts: ['@tanstack/react-query'],
        },
        // 🎨 Otimização de assets
        assetFileNames: (assetInfo) => {
          const info = assetInfo.name?.split('.') || []
          const ext = info[info.length - 1]
          if (/png|jpe?g|svg|gif|tiff|bmp|ico/i.test(ext || '')) {
            return `assets/images/[name]-[hash][extname]`
          }
          if (/woff2?|eot|ttf|otf/i.test(ext || '')) {
            return `assets/fonts/[name]-[hash][extname]`
          }
          return `assets/[name]-[hash][extname]`
        },
        chunkFileNames: 'assets/js/[name]-[hash].js',
        entryFileNames: 'assets/js/[name]-[hash].js',
      },
      // 🗑️ Tree shaking agressivo
      treeshake: {
        moduleSideEffects: false,
        propertyReadSideEffects: false,
        unknownGlobalSideEffects: false,
      },
    },
    // 🎨 Otimizações de CSS
    cssCodeSplit: true,
    cssMinify: true,
    // 📦 Otimizações de assets
    assetsInlineLimit: 4096,
    // 🗺️ Source maps apenas em desenvolvimento
    sourcemap: false,
    // 📊 Relatório de build
    reportCompressedSize: true,
    // 🎯 Chunk size warnings
    chunkSizeWarningLimit: 1000,
  },
  optimizeDeps: {
    // 📦 Pré-bundle de dependências
    include: [
      'react',
      'react-dom',
      '@supabase/supabase-js',
      'lucide-react',
      '@radix-ui/react-tabs',
      '@radix-ui/react-dialog',
      '@radix-ui/react-dropdown-menu',
      '@radix-ui/react-tooltip',
      '@tanstack/react-query',
    ],
    // 🚫 Excluir dependências desnecessárias
    exclude: ['@supabase/mcp-server-supabase'],
  },
  // 🎨 Otimizações de CSS
  css: {
    postcss: './postcss.config.js',
  },

})
