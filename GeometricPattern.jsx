export default function GeometricPattern({ className = "" }) {
  return (
    <div className={`absolute inset-0 pointer-events-none overflow-hidden ${className}`} aria-hidden="true">
      <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="geo-pattern" x="0" y="0" width="80" height="80" patternUnits="userSpaceOnUse">
            <rect width="80" height="80" fill="none" />
            <line x1="0" y1="0" x2="80" y2="80" stroke="currentColor" strokeWidth="0.4" strokeOpacity="0.07" />
            <line x1="80" y1="0" x2="0" y2="80" stroke="currentColor" strokeWidth="0.4" strokeOpacity="0.07" />
            <rect x="20" y="20" width="40" height="40" fill="none" stroke="currentColor" strokeWidth="0.4" strokeOpacity="0.05" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#geo-pattern)" />
      </svg>
    </div>
  );
}