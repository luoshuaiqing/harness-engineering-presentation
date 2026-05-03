# Harness Engineering Presentation Design

## Summary

Build a React/Vite presentation website about OpenAI's "Harness engineering: leveraging Codex in an agent-first world" article. The site should feel like a browser-native deck rather than a document: strong pacing, full-screen sections, keyboard navigation, and optional speaker notes.

## Audience

Engineer-leaning audience. The presentation should preserve technical substance and use the article's real framing, examples, and numbers.

## Goals

- Turn the article into a concise 8-slide presentation.
- Make the central operating model legible: humans steer, agents execute.
- Show the article's major systems ideas with diagram-like layouts rather than dense text.
- Support light presenter behavior with keyboard navigation and speaker notes.

## Non-goals

- Reproducing the OpenAI article design.
- Building a generic presentation framework.
- Adding live data, animations that distract from reading, or complex routing.

## Information Architecture

1. Title / thesis
2. Why harness engineering exists
3. Making the application legible to agents
4. Repository knowledge as the system of record
5. Enforcing architecture and taste
6. Throughput, autonomy, and what agent-generated means
7. Entropy and continuous cleanup
8. Closing takeaways

Each slide includes short speaker notes derived from the article.

## Interaction Design

- Vertical snap-scrolling, one slide per viewport on desktop.
- Keyboard navigation with Arrow Up / Down, Page Up / Down, Home / End.
- Presenter toggle to show or hide speaker notes.
- Progress rail for quick orientation and direct navigation.
- Mobile layout keeps slides readable without requiring exact viewport snapping.

## Visual Direction

- Editorial, light-theme presentation with strong red/orange accent blocks.
- Large type, asymmetrical layout, and bold section numbers.
- Diagram panels for flows and architecture rather than generic feature cards.
- Subtle motion only for hover/focus and progress transitions.

## Content Principles

- Source-grounded summaries only.
- Highlight article specifics including the empty repository start, million-line scale, roughly 1,500 PRs, roughly 3.5 PRs per engineer per day, worktree-local app validation, observability access, progressive disclosure in docs, enforced layer boundaries, minimal blocking merge gates, and garbage-collection-style cleanup.
- Avoid claims beyond what the article states.

## Technical Approach

- Vite + React single-page app.
- Presentation content stored as structured data in-repo.
- Reusable slide shell, diagram components, and notes panel.
- Vitest + Testing Library for core presentation behavior.

## Verification

- Component tests for rendering slides and notes toggle behavior.
- Production build passes.
- Local preview available via Vite.

## Constraints

- New standalone project under `/Users/shuaiqingluo/Desktop/harness-engineering-presentation`.
- No backend.
- Keep setup simple and dependency count low.
