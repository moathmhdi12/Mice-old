// Image optimization utility
export const optimizeImageUrl = (url, width = 800) => {
  if (!url) return url;
  
  // Add width parameter to Unsplash images for responsive sizing
  if (url.includes('unsplash.com')) {
    const separator = url.includes('?') ? '&' : '?';
    return `${url}${separator}w=${width}&q=75`;
  }
  
  // Add quality parameter to other image services
  if (url.includes('media.base44.com')) {
    const separator = url.includes('?') ? '&' : '?';
    return `${url}${separator}q=75`;
  }
  
  return url;
};

// Preload images for better perceived performance
export const preloadImage = (src) => {
  const img = new Image();
  img.src = src;
};

// Generate srcset for responsive images
export const generateSrcSet = (url, sizes = [400, 800, 1200]) => {
  if (!url.includes('unsplash.com')) return url;
  
  return sizes.map(size => `${optimizeImageUrl(url, size)} ${size}w`).join(', ');
};