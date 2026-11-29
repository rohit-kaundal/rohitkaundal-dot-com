import React from 'react'
import Blueprint from './Blueprint'

// Section opener: a mono index line, then a large light headline.
// Pass the headline as children so one word can carry the serif voice.
// Builds in like an editor object; `tag` names it on the wireframe.
const SectionHeading = ({ number, eyebrow, children, lede, className = '', tag }) => (
  <Blueprint className={`mb-16 lg:mb-20 ${className}`} tag={tag || `section / ${number}`}>
    <div className="label flex items-center gap-4 mb-6">
      <span className="text-varuna">{number}</span>
      <span className="h-px w-10 bg-rahu-border" aria-hidden="true" />
      <span>{eyebrow}</span>
    </div>
    <h2 className="text-4xl sm:text-5xl lg:text-6xl font-light text-veil leading-[1.08] max-w-4xl">
      {children}
    </h2>
    {lede && <p className="mt-6 text-lg text-saturn max-w-2xl leading-relaxed">{lede}</p>}
  </Blueprint>
)

export default SectionHeading
