// Performance monitoring and optimization utilities

export class PerformanceMonitor {
  private static instance: PerformanceMonitor;
  private metrics: Map<string, number> = new Map();
  
  static getInstance(): PerformanceMonitor {
    if (!PerformanceMonitor.instance) {
      PerformanceMonitor.instance = new PerformanceMonitor();
    }
    return PerformanceMonitor.instance;
  }

  // Monitor Core Web Vitals
  measureWebVitals() {
    // Largest Contentful Paint
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        this.metrics.set('LCP', entry.startTime);
      }
    }).observe({ type: 'largest-contentful-paint', buffered: true });

    // First Input Delay
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        this.metrics.set('FID', (entry as any).processingStart - entry.startTime);
      }
    }).observe({ type: 'first-input', buffered: true });

    // Cumulative Layout Shift
    let clsValue = 0;
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        if (!(entry as any).hadRecentInput) {
          clsValue += (entry as any).value;
          this.metrics.set('CLS', clsValue);
        }
      }
    }).observe({ type: 'layout-shift', buffered: true });
  }

  // Optimize based on device capabilities
  getDeviceOptimizations() {
    const isMobile = /Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    const isSlowConnection = 'connection' in navigator && 
      ['slow-2g', '2g', '3g'].includes((navigator as any).connection?.effectiveType);
    
    const memoryInfo = (performance as any).memory;
    const isLowMemory = memoryInfo && (memoryInfo.usedJSHeapSize / memoryInfo.jsHeapSizeLimit) > 0.8;

    return {
      isMobile,
      isSlowConnection,
      isLowMemory,
      shouldReduceAnimations: isMobile || isSlowConnection || isLowMemory,
      shouldLazyLoad: isSlowConnection || isLowMemory
    };
  }

  // Debounced scroll handler
  createOptimizedScrollHandler(callback: () => void, delay = 16) {
    let timeoutId: NodeJS.Timeout;
    let isScrolling = false;

    return () => {
      if (!isScrolling) {
        requestAnimationFrame(callback);
        isScrolling = true;
      }

      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        isScrolling = false;
      }, delay);
    };
  }

  // Measure component render time
  measureRender(componentName: string, renderFunction: () => void) {
    const start = performance.now();
    renderFunction();
    const end = performance.now();
    
    this.metrics.set(`${componentName}_render`, end - start);
    
    // Log slow renders
    if (end - start > 16) {
      console.warn(`Slow render detected in ${componentName}: ${(end - start).toFixed(2)}ms`);
    }
  }

  // Get performance metrics
  getMetrics() {
    return Object.fromEntries(this.metrics);
  }

  // Report performance issues
  reportPerformanceIssues() {
    const lcp = this.metrics.get('LCP');
    const fid = this.metrics.get('FID');
    const cls = this.metrics.get('CLS');

    const issues: string[] = [];
    
    if (lcp && lcp > 2500) issues.push('LCP too high');
    if (fid && fid > 100) issues.push('FID too high');
    if (cls && cls > 0.1) issues.push('CLS too high');

    if (issues.length > 0) {
      console.warn('Performance issues detected:', issues);
    }

    return issues;
  }
}

// Initialize performance monitoring
export const performanceMonitor = PerformanceMonitor.getInstance();

// Auto-start monitoring
if (typeof window !== 'undefined') {
  performanceMonitor.measureWebVitals();
}