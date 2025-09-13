import { useEffect, useState } from 'react';

interface PerformanceMetrics {
  loadTime: number;
  renderTime: number;
  memoryUsage: number;
  isSlowConnection: boolean;
}

export const usePerformance = () => {
  const [metrics, setMetrics] = useState<PerformanceMetrics>({
    loadTime: 0,
    renderTime: 0,
    memoryUsage: 0,
    isSlowConnection: false,
  });

  useEffect(() => {
    const measurePerformance = () => {
      // 測量頁面載入時間
      const loadTime = performance.now();
      
      // 測量記憶體使用量（如果支援）
      const memoryUsage = (performance as unknown as { memory?: { usedJSHeapSize: number } }).memory 
        ? (performance as unknown as { memory: { usedJSHeapSize: number } }).memory.usedJSHeapSize / 1024 / 1024 // MB
        : 0;

      // 檢測網路連線速度
      const connection = (navigator as unknown as { connection?: { effectiveType: string } }).connection;
      const isSlowConnection = connection 
        ? connection.effectiveType === 'slow-2g' || connection.effectiveType === '2g'
        : false;

      setMetrics({
        loadTime,
        renderTime: performance.now() - loadTime,
        memoryUsage,
        isSlowConnection,
      });
    };

    // 在頁面載入完成後測量效能
    if (document.readyState === 'complete') {
      measurePerformance();
    } else {
      window.addEventListener('load', measurePerformance);
    }

    return () => {
      window.removeEventListener('load', measurePerformance);
    };
  }, []);

  const logPerformance = (componentName: string) => {
    console.log(`[Performance] ${componentName}:`, {
      loadTime: `${metrics.loadTime.toFixed(2)}ms`,
      renderTime: `${metrics.renderTime.toFixed(2)}ms`,
      memoryUsage: `${metrics.memoryUsage.toFixed(2)}MB`,
      isSlowConnection: metrics.isSlowConnection,
    });
  };

  return {
    metrics,
    logPerformance,
  };
};
