import React from 'react'

function ProgressRail({ slides, activeIndex, onJump }) {
  return (
    <nav className="progress-rail" aria-label="Presentation progress">
      {slides.map((slide, index) => (
        <button
          key={slide.id}
          type="button"
          className={index === activeIndex ? 'progress-dot active' : 'progress-dot'}
          aria-label={`Go to slide ${index + 1}: ${slide.title}`}
          onClick={() => onJump(index)}
        >
          <span className="progress-index">{slide.label}</span>
          <span className="progress-title" aria-hidden="true">
            {slide.title}
          </span>
        </button>
      ))}
    </nav>
  )
}

export default ProgressRail
