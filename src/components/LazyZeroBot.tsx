import React, { lazy, Suspense, useState, useEffect } from 'react';
import { usePerformanceContext } from '@/components/performance/PerformanceProvider';

// Lazy load ZeroBot only when needed
const ZeroBot5 = lazy(() => import('@/components/ai/ZeroBot5'));

interface LazyZeroBotProps {
  currentUser?: any;
}

export function LazyZeroBot({ currentUser }: LazyZeroBotProps) {
  const { isMobile, shouldLazyLoad } = usePerformanceContext();
  const [shouldLoad, setShouldLoad] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  // Delay loading ZeroBot until after critical render
  useEffect(() => {
    if (shouldLazyLoad) {
      // For slow connections, load only on user interaction
      return;
    }
    
    const timer = setTimeout(() => setShouldLoad(true), 1000);
    return () => clearTimeout(timer);
  }, [shouldLazyLoad]);

  // Handle user interaction to load ZeroBot
  useEffect(() => {
    const handleUserInteraction = () => {
      if (!shouldLoad) {
        setShouldLoad(true);
      }
    };

    const events = ['click', 'scroll', 'keydown', 'touchstart'];
    events.forEach(event => {
      document.addEventListener(event, handleUserInteraction, { once: true, passive: true });
    });

    return () => {
      events.forEach(event => {
        document.removeEventListener(event, handleUserInteraction);
      });
    };
  }, [shouldLoad]);

  if (!shouldLoad) {
    return null;
  }

  return (
    <Suspense fallback={null}>
      <ZeroBot5
        enableVoice={!isMobile} // Disable voice on mobile for performance
        enableRealtime={!shouldLazyLoad} // Disable realtime on slow connections
        showAnalytics={false} // Disable analytics initially
        sellerMode={currentUser?.isSeller || false}
        enableAI={true}
        isMobile={isMobile}
        showInitially={false} // Don't show initially for better performance
      />
    </Suspense>
  );
}