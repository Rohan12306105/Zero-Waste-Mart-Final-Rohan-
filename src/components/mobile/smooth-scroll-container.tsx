import React, { useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';
import { useMobilePerformance } from '@/hooks/use-mobile-performance';

interface SmoothScrollContainerProps {
  children: React.ReactNode;
  className?: string;
  enableVirtualization?: boolean;
}

export const SmoothScrollContainer: React.FC<SmoothScrollContainerProps> = ({
  children,
  className,
  enableVirtualization = false
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { isMobile, getOptimizationClass, createOptimizedScrollHandler } = useMobilePerformance();

  useEffect(() => {
    if (!isMobile || !containerRef.current) return;

    const container = containerRef.current;
    
    // Enable smooth scrolling with momentum
    (container.style as any).webkitOverflowScrolling = 'touch';
    container.style.overscrollBehavior = 'contain';
    
    // Optimize scroll performance
    const optimizedScrollHandler = createOptimizedScrollHandler(() => {
      // Handle scroll events with throttling
      const scrollTop = container.scrollTop;
      
      // Optional: Implement virtual scrolling for large lists
      if (enableVirtualization) {
        // Virtual scrolling logic would go here
      }
    });

    container.addEventListener('scroll', optimizedScrollHandler, { passive: true });

    return () => {
      container.removeEventListener('scroll', optimizedScrollHandler);
    };
  }, [isMobile, createOptimizedScrollHandler, enableVirtualization]);

  return (
    <div
      ref={containerRef}
      className={cn(
        'overflow-auto',
        isMobile && 'mobile-scroll',
        getOptimizationClass(),
        className
      )}
      style={{
        WebkitOverflowScrolling: 'touch',
        overscrollBehavior: 'contain',
        scrollBehavior: 'smooth'
      }}
    >
      {children}
    </div>
  );
};