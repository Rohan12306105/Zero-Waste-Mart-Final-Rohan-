import React, { createContext, useContext, useEffect } from 'react';
import { usePerformance } from '@/hooks/use-performance';

interface PerformanceContextType {
  isMobile: boolean;
  shouldLazyLoad: boolean;
  getOptimizationClasses: () => string;
  createOptimizedScrollHandler: (handler: () => void) => () => void;
}

const PerformanceContext = createContext<PerformanceContextType | undefined>(undefined);

export function usePerformanceContext() {
  const context = useContext(PerformanceContext);
  if (!context) {
    throw new Error('usePerformanceContext must be used within PerformanceProvider');
  }
  return context;
}

interface PerformanceProviderProps {
  children: React.ReactNode;
}

export function PerformanceProvider({ children }: PerformanceProviderProps) {
  const { 
    metrics, 
    isMobile, 
    getOptimizationClasses, 
    createOptimizedScrollHandler,
    shouldLazyLoad 
  } = usePerformance();

  // Apply global performance optimizations
  useEffect(() => {
    const root = document.documentElement;
    const body = document.body;
    
    // Add performance classes
    body.classList.add(...getOptimizationClasses().split(' '));
    
    // Set CSS custom properties for mobile
    if (isMobile) {
      root.style.setProperty('--mobile-vh', `${window.innerHeight * 0.01}px`);
      
      const handleResize = () => {
        root.style.setProperty('--mobile-vh', `${window.innerHeight * 0.01}px`);
      };
      
      window.addEventListener('resize', handleResize);
      window.addEventListener('orientationchange', handleResize);
      
      return () => {
        window.removeEventListener('resize', handleResize);
        window.removeEventListener('orientationchange', handleResize);
      };
    }
    
    // Preload critical resources
    if (!shouldLazyLoad) {
      const preloadLink = document.createElement('link');
      preloadLink.rel = 'preload';
      preloadLink.as = 'style';
      preloadLink.href = '/styles/animations.css';
      document.head.appendChild(preloadLink);
    }
    
    return () => {
      body.classList.remove(...getOptimizationClasses().split(' '));
    };
  }, [getOptimizationClasses, isMobile, shouldLazyLoad]);

  return (
    <PerformanceContext.Provider value={{
      isMobile,
      shouldLazyLoad,
      getOptimizationClasses,
      createOptimizedScrollHandler
    }}>
      {children}
    </PerformanceContext.Provider>
  );
}