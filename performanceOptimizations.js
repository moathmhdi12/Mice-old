// Performance optimizations for the MIC NSW website
import { getOptimalImageQuality } from './networkOptimization'

// 1. Cache strategy for images with network-aware quality
export const setupImageCache = () => {
  if ('caches' in window) {
    const { quality } = getOptimalImageQuality();
    caches.open('images-v1').then(cache => {
      const imageUrls = [
        'https://media.base44.com/images/public/6a109ce14107bcd49881234c/f05f210f4_generated_5f156c09.png',
        'https://media.base44.com/images/public/6a109ce14107bcd49881234c/974089fd4_Removebackgroundproject-23May2026at052007.png',
      ];
      imageUrls.forEach(url => {
        cache.add(url).catch(() => {});
      });
    });
  }
};

// 2. Optimize fonts loading
export const optimizeFontsLoading = () => {
  const link = document.createElement('link');
  link.rel = 'preload';
  link.as = 'style';
  link.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Cormorant+Garamond:wght@400;600;700&display=swap';
  document.head.appendChild(link);
};

// 3. Prefetch critical routes
export const prefetchRoutes = (router) => {
  const criticalRoutes = ['/services', '/packages', '/contact'];
  if ('requestIdleCallback' in window) {
    requestIdleCallback(() => {
      criticalRoutes.forEach(route => {
        const link = document.createElement('link');
        link.rel = 'prefetch';
        link.href = route;
        document.head.appendChild(link);
      });
    });
  }
};

// 4. Reduce layout shifts
export const preventLayoutShift = () => {
  // Add font-display: swap to prevent FOUT
  const style = document.createElement('style');
  style.innerHTML = `
    @font-face {
      font-display: swap;
    }
  `;
  document.head.appendChild(style);
};

// 5. Disable animations on low-end devices
export const reduceMotionForLowEndDevices = () => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.documentElement.style.setProperty('--animation-duration', '0.01ms');
  }
};

// Initialize all optimizations
export const initializePerformanceOptimizations = () => {
  setupImageCache();
  optimizeFontsLoading();
  preventLayoutShift();
  reduceMotionForLowEndDevices();
};