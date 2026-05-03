import React from 'react'
import { render, screen } from '@testing-library/react'
import App from './App'

describe('Harness engineering presentation', () => {
  test('renders multiple slide sections from the article structure', () => {
    render(<App />)

    expect(
      screen.getByRole('heading', {
        name: /harness engineering: leveraging codex in an agent-first world/i,
      }),
    ).toBeInTheDocument()

    expect(
      screen.getByRole('heading', {
        name: /repo as system of record/i,
      }),
    ).toBeInTheDocument()

    expect(
      screen.getByRole('heading', {
        name: /continuous cleanup/i,
      }),
    ).toBeInTheDocument()

    expect(
      screen.getByRole('link', {
        name: /view source article/i,
      }),
    ).toBeInTheDocument()
  })

  test('does not expose speaker notes in the public website UI', () => {
    render(<App />)

    expect(
      screen.queryByRole('button', {
        name: /speaker notes/i,
      }),
    ).not.toBeInTheDocument()
    expect(screen.queryByText(/^speaker notes$/i)).not.toBeInTheDocument()
    expect(
      screen.queryByText(/explain why harness engineering is not just tooling/i),
    ).not.toBeInTheDocument()
  })
})
