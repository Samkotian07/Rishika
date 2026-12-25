import { useState } from 'react'

/**
 * Renders decorative floral / rose images with `mix-blend-multiply` so any solid
 * white/light background melts seamlessly into the cream-and-sage theme.
 * Falls back cleanly to a subtle inline SVG rose flourish if an asset fails to load.
 */
export default function FloralAccent({
  src,
  alt = '',
  className = '',
  style = {},
  parallaxOffset = 0,
  flipX = false,
  flipY = false,
  rotate = 0,
  opacity = 0.9,
}) {
  const [hasError, setHasError] = useState(false)

  const transformParts = [
    parallaxOffset ? `translate3d(0, ${parallaxOffset}px, 0)` : '',
    rotate ? `rotate(${rotate}deg)` : '',
    flipX ? 'scaleX(-1)' : '',
    flipY ? 'scaleY(-1)' : '',
  ]
    .filter(Boolean)
    .join(' ')

  if (!src || hasError) {
    return (
      <svg
        viewBox="0 0 120 120"
        aria-hidden="true"
        className={`pointer-events-none select-none text-crimson/25 ${className}`}
        style={{
          transform: transformParts || undefined,
          opacity,
          ...style,
        }}
      >
        <path
          fill="currentColor"
          d="M60 16c10 14 28 16 32 32 4 14-10 26-22 28 12 8 18 22 8 32-12-4-16-14-18-24-2 10-6 20-18 24-10-10-4-24 8-32-12-2-26-14-22-28 4-16 22-18 32-32Z"
        />
        <circle cx="60" cy="54" r="9" fill="#C5A059" opacity="0.45" />
      </svg>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setHasError(true)}
      className={`floral-blend select-none pointer-events-none ${className}`}
      style={{
        transform: transformParts || undefined,
        opacity,
        ...style,
      }}
    />
  )
}
