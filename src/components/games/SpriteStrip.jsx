import React from 'react'

/*
 * Plays a horizontal sprite strip (frames laid out left to right) with a CSS
 * steps() animation. `sprite` comes from src/data/games.js. Decorative by
 * default; pass `label` to make it an image for screen readers. Under reduced
 * motion it holds the first frame.
 */
const SpriteStrip = ({ sprite, scale = 1, label, className = '', style }) => {
  const fw = sprite.w || sprite.size
  const fh = sprite.h || sprite.size
  const w = fw * scale
  const h = fh * scale
  return (
    <div
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : 'true'}
      className={`sprite-strip ${className}`}
      style={{
        width: w,
        height: h,
        backgroundImage: `url(${sprite.src})`,
        backgroundSize: `${w * sprite.frames}px ${h}px`,
        '--strip': `-${w * sprite.frames}px`,
        animationDuration: `${sprite.frames / sprite.fps}s`,
        animationTimingFunction: `steps(${sprite.frames})`,
        ...style,
      }}
    />
  )
}

export default SpriteStrip
