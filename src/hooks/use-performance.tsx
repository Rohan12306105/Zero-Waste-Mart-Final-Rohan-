import { useEffect, useState, useCallback, useMemo } from 'react';

interface PerformanceMetrics {
  connectionType: string;
  isSlowConnection: boolean;
  shouldReduceAnimations: boolean;
  isMobile: boolean;
  memoryPressure: 'low' | 'medium' | 'high';
}

export function usePerformance() {
  const [metrics, setMetrics] = useState<PerformanceMetrics>({
    connectionType: 'unknown',
    isSlowConnection: false,
    shouldReduceAnimations: false,
    isMobile: false,
    memoryPressure: 'low'
  });

  // Detect device type
  const isMobile = useMemo(() => {
    return window.innerWidth < 768 || /Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
  }, []);

  // Monitor connection
  useEffect(() => {
    const connection = (navigator as any).connection;
    if (connection) {
      const updateConnection = () => {
        const effectiveType = connection.effectiveType || '4g';
        const isSlowConnection = ['slow-2g', '2g', '3g'].includes(effectiveType);
        
        setMetrics(prev => ({ 
          ...prev, 
          connectionType: effectiveType,
          isSlowConnection,
          shouldReduceAnimations: isSlowConnection || isMobile
        }));
      };

      updateConnection();
      connection.addEventListener('change', updateConnection);
      return () => connection.removeEventListener('change', updateConnection);
    }
  }, [isMobile]);

  // Monitor memory usage
  useEffect(() => {
    if ('memory' in performance) {
      const memory = (performance as any).memory;
      if (memory) {
        const usageRatio = memory.usedJSHeapSize / memory.jsHeapSizeLimit;
        let memoryPressure: 'low' | 'medium' | 'high' = 'low';
        
        if (usageRatio > 0.8) memoryPressure = 'high';
        else if (usageRatio > 0.6) memoryPressure = 'medium';
        
        setMetrics(prev => ({ ...prev, memoryPressure, isMobile }));
      }
    }
  }, [isMobile]);

  // Performance optimization classes
  const getOptimizationClasses = useCallback(() => {
    const classes = ['gpu-accelerated'];
    
    if (metrics.shouldReduceAnimations) classes.push('reduce-animations');
    if (metrics.isMobile) classes.push('mobile-optimized');
    if (metrics.memoryPressure === 'high') classes.push('memory-conserve');
    
    return classes.join(' ');
  }, [metrics]);

  // Optimized scroll handler
  const createOptimizedScrollHandler = useCallback((handler: () => void) => {
    let ticking = false;
    
    return () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          handler();
          ticking = false;
        });
        ticking = true;
      }
    };
  }, []);

  return {
    metrics,
    isMobile,
    getOptimizationClasses,
    createOptimizedScrollHandler,
    shouldLazyLoad: metrics.isSlowConnection || metrics.memoryPressure === 'high'
  };
}