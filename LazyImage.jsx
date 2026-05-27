import { useState, useEffect } from 'react';
import { getOptimalImageQuality } from '@/lib/networkOptimization';

export default function LazyImage({ src, alt, className = '', ...props }) {
  const [imageSrc, setImageSrc] = useState(null);
  const [imageRef, setImageRef] = useState(null);
  const [lowQualitySrc, setLowQualitySrc] = useState(null);

  useEffect(() => {
    // Generate low-quality placeholder for LQIP (Low Quality Image Placeholder)
    if (src) {
      setLowQualitySrc(`${src}?w=50&q=10`);
    }
  }, [src]);

  useEffect(() => {
    let observer;
    const img = imageRef;

    if (img && 'IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        entries => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              const { quality } = getOptimalImageQuality();
              const optimizedSrc = `${src}?q=${quality}`;
              setImageSrc(optimizedSrc);
              if (observer) {
                observer.unobserve(img);
              }
            }
          });
        },
        { rootMargin: '100px' }
      );
      observer.observe(img);
    } else {
      // Fallback for browsers that don't support IntersectionObserver
      const { quality } = getOptimalImageQuality();
      setImageSrc(`${src}?q=${quality}`);
    }

    return () => {
      if (observer && img) {
        observer.unobserve(img);
      }
    };
  }, [src, imageRef]);

  return (
    <img
      ref={setImageRef}
      src={imageSrc || lowQualitySrc || src}
      alt={alt}
      className={className}
      loading="lazy"
      decoding="async"
      {...props}
    />
  );
}