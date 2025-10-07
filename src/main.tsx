
import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App-optimized.tsx';
import './index.css';
import { performanceMonitor } from './utils/performance-monitor';

// Register service worker for performance optimization
if ('serviceWorker' in navigator && 'caches' in window) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js', { scope: '/' })
      .then((registration) => {
        console.log('✅ Service Worker registered');
        
        // Auto-update on new version
        registration.addEventListener('updatefound', () => {
          const newWorker = registration.installing;
          if (newWorker) {
            newWorker.addEventListener('statechange', () => {
              if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                // Silently update for better UX
                window.location.reload();
              }
            });
          }
        });
      })
      .catch((error) => {
        console.log('Service Worker registration failed:', error);
      });
  });
}

// Initialize performance monitoring
if (typeof window !== 'undefined') {
  performanceMonitor.measureWebVitals();
}

// Preload critical resources for better performance
const preloadCriticalResources = () => {
  const resources = [
    '/styles/core-performance.css',
    '/styles/base.css'
  ];
  
  resources.forEach(href => {
    const link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'style';
    link.href = href;
    document.head.appendChild(link);
  });
};

// Optimize loading based on user interaction
const optimizedPreload = setTimeout(preloadCriticalResources, 1000);
['mousedown', 'touchstart', 'scroll', 'keydown'].forEach(event => {
  document.addEventListener(event, () => {
    clearTimeout(optimizedPreload);
    preloadCriticalResources();
  }, { once: true, passive: true });
});

// Create root with performance optimization
const rootElement = document.getElementById("root");
if (!rootElement) throw new Error("Failed to find the root element");

const root = createRoot(rootElement);

// Measure initial render performance
const renderStart = performance.now();
root.render(<App />);

// Log performance metrics
requestAnimationFrame(() => {
  const renderTime = performance.now() - renderStart;
  console.log(`⚡ Initial render: ${renderTime.toFixed(2)}ms`);
  
  // Report Core Web Vitals after 3 seconds
  setTimeout(() => {
    const metrics = performanceMonitor.getMetrics();
    console.log('📊 Performance Metrics:', metrics);
  }, 3000);
});
