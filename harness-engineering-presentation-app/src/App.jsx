import React, { useEffect, useRef, useState } from 'react'
import ProgressRail from './components/ProgressRail'
import SlideDeck from './components/SlideDeck'
import { slides } from './content/slides'

function App() {
  const [activeIndex, setActiveIndex] = useState(0)
  const sectionRefs = useRef([])

  const jumpTo = (index) => {
    sectionRefs.current[index]?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    })

    setActiveIndex(index)
  }

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((left, right) => right.intersectionRatio - left.intersectionRatio)[0]

        if (!visible) return

        const index = Number(visible.target.dataset.index)

        if (!Number.isNaN(index)) {
          setActiveIndex(index)
        }
      },
      {
        threshold: [0.35, 0.6, 0.85],
      },
    )

    sectionRefs.current.forEach((node) => {
      if (node) observer.observe(node)
    })

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const handleKeyDown = (event) => {
      const nextIndexByKey = {
        ArrowDown: Math.min(activeIndex + 1, slides.length - 1),
        PageDown: Math.min(activeIndex + 1, slides.length - 1),
        ArrowUp: Math.max(activeIndex - 1, 0),
        PageUp: Math.max(activeIndex - 1, 0),
        Home: 0,
        End: slides.length - 1,
      }

      if (!(event.key in nextIndexByKey)) return

      event.preventDefault()
      jumpTo(nextIndexByKey[event.key])
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [activeIndex])

  const registerSection = (index, node) => {
    if (!node) return
    node.dataset.index = String(index)
    sectionRefs.current[index] = node
  }

  return (
    <div className="presentation-shell">
      <header className="site-header">
        <div className="header-copy">
          <p className="kicker">Presentation website</p>
          <h1>Harness engineering: leveraging Codex in an agent-first world</h1>
          <p className="header-meta">
            Adapted from the February 11, 2026 OpenAI engineering article by Ryan Lopopolo.
          </p>
        </div>
        <div className="header-actions">
          <a
            className="source-link"
            href="https://openai.com/index/harness-engineering/"
            target="_blank"
            rel="noreferrer"
          >
            View source article
          </a>
        </div>
      </header>

      <main className="presentation-body">
        <ProgressRail slides={slides} activeIndex={activeIndex} onJump={jumpTo} />
        <SlideDeck slides={slides} activeIndex={activeIndex} onSectionRef={registerSection} />
      </main>

      <footer className="site-footer">
        <span>Article-derived slide deck for a keynote-style walkthrough of harness engineering.</span>
        <span>Use arrow keys, Page Up/Down, Home, or End to navigate.</span>
      </footer>
    </div>
  )
}

export default App
