import React, { useEffect } from 'react';
import { useMobilePerformance } from '@/hooks/use-mobile-performance';
import { useIsMobile } from '@/hooks/use-mobile';

interface MobileOptimizationProviderProps {
  children: React.ReactNode;
}

export const MobileOptimizationProvider: React.FC<MobileOptimizationProviderProps> = ({ children }) => {
  const { performanceMetrics, shouldReduceAnimations } = useMobilePerformance();
  const isMobile = useIsMobile();

  useEffect(() => {
    if (!isMobile) return;

    // Prevent zoom on input focus
    const viewport = document.querySelector('meta[name="viewport"]');
    if (viewport) {
      viewport.setAttribute('content', 'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no');
    }

    // Optimize viewport for mobile
    const root = document.documentElement;
    root.style.setProperty('--mobile-viewport-height', `${window.innerHeight}px`);

    // Handle viewport changes (e.g., keyboard opening)
    const handleResize = () => {
      root.style.setProperty('--mobile-viewport-height', `${window.innerHeight}px`);
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('orientationchange', handleResize);

    // Add performance class to body
    document.body.classList.add('mobile-optimized');
    
    if (shouldReduceAnimations) {
      document.body.classList.add('reduce-animations');
    }

    if (performanceMetrics.isSlowConnection) {
      document.body.classList.add('slow-connection');
    }

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('orientationchange', handleResize);
      document.body.classList.remove('mobile-optimized', 'reduce-animations', 'slow-connection');
    };
  }, [isMobile, shouldReduceAnimations, performanceMetrics.isSlowConnection]);

  // Add meta tag for iOS safe area support
  useEffect(() => {
    if (!isMobile) return;

    const existingMeta = document.querySelector('meta[name="theme-color"]');
    if (!existingMeta) {
      const meta = document.createElement('meta');
      meta.name = 'theme-color';
      meta.content = '#8b5cf6';
      document.head.appendChild(meta);
    }

    // Add support for iOS status bar
    const statusBarMeta = document.createElement('meta');
    statusBarMeta.name = 'apple-mobile-web-app-status-bar-style';
    statusBarMeta.content = 'default';
    document.head.appendChild(statusBarMeta);

    return () => {
      if (!existingMeta) {
        const meta = document.querySelector('meta[name="theme-color"]');
        meta?.remove();
      }
      statusBarMeta.remove();
    };
  }, [isMobile]);

  return <>{children}</>;
};