// Network optimization for slow connections
export const getNetworkType = () => {
  if (!('connection' in navigator)) {
    return 'unknown';
  }
  
  const connection = navigator.connection;
  const effectiveType = connection.effectiveType;
  
  return {
    effectiveType,
    isSlow: effectiveType === '3g' || effectiveType === '4g' && connection.saveData,
    isVerySlow: effectiveType === '2g',
    saveData: connection.saveData || false,
  };
};

// Adaptive image loading based on network speed
export const getOptimalImageQuality = () => {
  const { isSlow, isVerySlow } = getNetworkType();
  
  if (isVerySlow) return { quality: 50, format: 'webp' };
  if (isSlow) return { quality: 65, format: 'webp' };
  return { quality: 85, format: 'auto' };
};

// Delay non-critical scripts on slow networks
export const deferNonCriticalScripts = () => {
  const { isSlow } = getNetworkType();
  
  if (isSlow && 'requestIdleCallback' in window) {
    // Defer analytics and tracking
    const scripts = document.querySelectorAll('script[data-defer="true"]');
    scripts.forEach(script => {
      requestIdleCallback(() => {
        const newScript = document.createElement('script');
        newScript.src = script.src;
        document.body.appendChild(newScript);
      });
    });
  }
};

// Reduce animation on slow networks
export const reduceAnimationsOnSlowNetwork = () => {
  const { isSlow } = getNetworkType();
  
  if (isSlow) {
    const style = document.createElement('style');
    style.innerHTML = `
      * {
        animation-duration: 0.01ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.01ms !important;
      }
    `;
    document.head.appendChild(style);
  }
};

// Monitor network changes
export const monitorNetworkChanges = (callback) => {
  if ('connection' in navigator) {
    navigator.connection.addEventListener('change', () => {
      callback(getNetworkType());
    });
  }
};

// Initialize all network optimizations
export const initializeNetworkOptimizations = () => {
  reduceAnimationsOnSlowNetwork();
  deferNonCriticalScripts();
};