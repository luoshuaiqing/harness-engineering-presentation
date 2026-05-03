import React from 'react'

function DiagramPanel({ title, steps }) {
  return (
    <div className="diagram-panel" aria-label={title}>
      <div className="diagram-title">{title}</div>
      <div className="diagram-flow">
        {steps.map((step, index) => (
          <React.Fragment key={step}>
            <div className="diagram-step">
              <span className="diagram-index">{String(index + 1).padStart(2, '0')}</span>
              <span className="diagram-copy">{step}</span>
            </div>
            {index < steps.length - 1 ? <div className="diagram-arrow" aria-hidden="true" /> : null}
          </React.Fragment>
        ))}
      </div>
    </div>
  )
}

export default DiagramPanel
