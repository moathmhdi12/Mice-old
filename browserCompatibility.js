// Browser compatibility enhancements
export const setupBrowserCompatibility = () => {
  // Detect browser type
  const ua = navigator.userAgent;
  const isIE = /MSIE|Trident|Edge\//.test(ua);
  const isOldBrowser = /MSIE [6-9]|Trident|IE/.test(ua);
  
  if (isOldBrowser) {
    document.documentElement.classList.add('is-legacy-browser');
  }
  
  // Add browser detection classes
  if (/Edge/.test(ua)) {
    document.documentElement.classList.add('is-edge');
  } else if (/Chrome/.test(ua)) {
    document.documentElement.classList.add('is-chrome');
  } else if (/Safari/.test(ua)) {
    document.documentElement.classList.add('is-safari');
  } else if (/Firefox/.test(ua)) {
    document.documentElement.classList.add('is-firefox');
  }
  
  // Feature detection
  setupFeatureDetection();
};

// Detect and handle missing features
const setupFeatureDetection = () => {
  const features = {
    hasIntersectionObserver: 'IntersectionObserver' in window,
    hasRequestIdleCallback: 'requestIdleCallback' in window,
    hasServiceWorker: 'serviceWorker' in navigator,
    hasFetch: 'fetch' in window,
    hasLocalStorage: 'localStorage' in window,
    hasSessionStorage: 'sessionStorage' in window,
    hasWebP: testWebPSupport(),
    hasWebGL: testWebGLSupport(),
  };
  
  document.documentElement.dataset.features = JSON.stringify(features);
  return features;
};

// Test WebP support
const testWebPSupport = () => {
  try {
    const canvas = document.createElement('canvas');
    return canvas.toDataURL('image/webp').indexOf('image/webp') === 5;
  } catch (err) {
    return false;
  }
};

// Test WebGL support
const testWebGLSupport = () => {
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch (err) {
    return false;
  }
};

// Fallback styles for older browsers
export const addLegacyBrowserFallbacks = () => {
  const style = document.createElement('style');
  style.innerHTML = `
    /* Fallbacks for older browsers */
    .is-legacy-browser {
      --radius: 0px;
    }
    
    .is-legacy-browser .rounded-md {
      border-radius: 0;
    }
    
    .is-legacy-browser .transition-all {
      transition: none;
    }
    
    .is-legacy-browser .animate-spin {
      animation: none;
    }
    
    /* Ensure flexbox works in older browsers */
    .is-legacy-browser [style*="display: flex"] {
      display: -webkit-box;
      display: -webkit-flex;
      display: -ms-flexbox;
    }
    
    /* Grid fallback */
    .is-legacy-browser [style*="display: grid"] {
      display: -ms-grid;
    }
  `;
  document.head.appendChild(style);
};