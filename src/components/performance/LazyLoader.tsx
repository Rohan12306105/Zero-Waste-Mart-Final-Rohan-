// @ts-nocheck
import React, { Suspense, lazy, ComponentType } from 'react';

interface LazyLoaderProps {
  component: () => Promise<{ default: ComponentType<any> }>;
  fallback?: React.ReactNode;
  delay?: number;
}

const defaultFallback = (
  <div className="flex items-center justify-center p-4">
    <div className="loading-skeleton w-full h-32 rounded-md"></div>
  </div>
);

export function LazyLoader({ component, fallback = defaultFallback, delay = 0 }: LazyLoaderProps) {
  const LazyComponent = lazy(() => {
    if (delay > 0) {
      return new Promise(resolve => {
        setTimeout(() => {
          resolve(component());
        }, delay);
      });
    }
    return component();
  });

  return (
    <Suspense fallback={fallback}>
      <LazyComponent />
    </Suspense>
  );
}