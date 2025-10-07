import { useEffect, useState, useCallback } from 'react';
import { useIsMobile } from './use-mobile';

interface PerformanceMetrics {
  fps: number;
  memoryUsage: number;
  connectionType: string;
  isSlowConnection: boolean;
}

export function useMobilePerformance() {
  const isMobile = useIsMobile();
  const [performanceMetrics, setPerformanceMetrics] = useState<PerformanceMetrics>({
    fps: 60,
    memoryUsage: 0,
    connectionType: 'unknown',
    isSlowConnection: false
  });

  const [shouldReduceAnimations, setShouldReduceAnimations] = useState(false);

  // Monitor FPS
  useEffect(() => {
    if (!isMobile) return;

    let frameCount = 0;
    let lastTime = performance.now();
    let animationId: number;

    const measureFPS = () => {
      frameCount++;
      const currentTime = performance.now();
      
      if (currentTime >= lastTime + 1000) {
        const fps = Math.round((frameCount * 1000) / (currentTime - lastTime));
        setPerformanceMetrics(prev => ({ ...prev, fps }));
        
        // Reduce animations if FPS is low
        setShouldReduceAnimations(fps < 30);
        
        frameCount = 0;
        lastTime = currentTime;
      }
      
      animationId = requestAnimationFrame(measureFPS);
    };

    animationId = requestAnimationFrame(measureFPS);

    return () => {
      cancelAnimationFrame(animationId);
    };
  }, [isMobile]);

  // Monitor memory usage
  useEffect(() => {
    if (!isMobile || !('memory' in performance)) return;

    const updateMemoryUsage = () => {
      const memory = (performance as any).memory;
      if (memory) {
        const memoryUsage = Math.round((memory.usedJSHeapSize / memory.jsHeapSizeLimit) * 100);
        setPerformanceMetrics(prev => ({ ...prev, memoryUsage }));
      }
    };

    updateMemoryUsage();
    const interval = setInterval(updateMemoryUsage, 5000);

    return () => clearInterval(interval);
  }, [isMobile]);

  // Monitor connection type
  useEffect(() => {
    if (!isMobile || !('connection' in navigator)) return;

    const connection = (navigator as any).connection;
    if (connection) {
      const updateConnection = () => {
        const connectionType = connection.effectiveType || 'unknown';
        const isSlowConnection = ['slow-2g', '2g'].includes(connectionType);
        
        setPerformanceMetrics(prev => ({ 
          ...prev, 
          connectionType,
          isSlowConnection 
        }));
      };

      updateConnection();
      connection.addEventListener('change', updateConnection);

      return () => {
        connection.removeEventListener('change', updateConnection);
      };
    }
  }, [isMobile]);

  // Optimize performance based on metrics
  const getOptimizationClass = useCallback(() => {
    if (!isMobile) return '';
    
    const classes = ['mobile-optimized'];
    
    if (shouldReduceAnimations || performanceMetrics.isSlowConnection) {
      classes.push('reduce-animations');
    }
    
    if (performanceMetrics.memoryUsage > 80) {
      classes.push('low-memory');
    }
    
    return classes.join(' ');
  }, [isMobile, shouldReduceAnimations, performanceMetrics]);

  // Debounced scroll handler for better performance
  const createOptimizedScrollHandler = useCallback((handler: () => void, delay = 16) => {
    let timeoutId: NodeJS.Timeout;
    let isScrolling = false;

    return () => {
      if (!isScrolling) {
        window.requestAnimationFrame(handler);
        isScrolling = true;
      }

      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        isScrolling = false;
      }, delay);
    };
  }, []);

  return {
    isMobile,
    performanceMetrics,
    shouldReduceAnimations,
    getOptimizationClass,
    createOptimizedScrollHandler
  };
}

// CSS classes for performance optimization
export const performanceCSS = `
.mobile-optimized {
  transform: translateZ(0);
  -webkit-transform: translateZ(0);
  backface-visibility: hidden;
  -webkit-backface-visibility: hidden;
}

.reduce-animations * {
  animation-duration: 0.1s !important;
  transition-duration: 0.1s !important;
}

.low-memory * {
  will-change: auto !important;
}

.mobile-optimized img {
  loading: lazy;
  decoding: async;
}

.mobile-optimized video {
  preload: metadata;
}
`;