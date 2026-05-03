import React from 'react'
import DiagramPanel from './DiagramPanel'

function SlideDeck({ slides, activeIndex, onSectionRef }) {
  return (
    <div className="deck" role="presentation">
      {slides.map((slide, index) => (
        <section
          key={slide.id}
          ref={(node) => onSectionRef(index, node)}
          className={index === activeIndex ? 'slide active' : 'slide'}
          aria-labelledby={`slide-title-${slide.id}`}
        >
          <div className="slide-frame">
            <div className="slide-meta">
              <div className="slide-meta-primary">
                <span className="slide-label">{slide.label}</span>
                <span className="slide-eyebrow">{slide.eyebrow}</span>
              </div>
              <span className="slide-position">
                {String(index + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
              </span>
            </div>
            <div className="slide-main">
              <div className="slide-copy">
                <h2 id={`slide-title-${slide.id}`}>{slide.title}</h2>
                <p className="slide-lead">{slide.lead}</p>
                <ul className="slide-bullets">
                  {slide.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>
              <div className="slide-aside">
                {slide.diagram ? <DiagramPanel title={slide.diagram.title} steps={slide.diagram.steps} /> : null}
                {slide.stats ? (
                  <dl className="stats-grid">
                    {slide.stats.map(([label, value]) => (
                      <div key={label} className="stat-card">
                        <dt>{label}</dt>
                        <dd>{value}</dd>
                      </div>
                    ))}
                  </dl>
                ) : null}
              </div>
            </div>
          </div>
        </section>
      ))}
    </div>
  )
}

export default SlideDeck
