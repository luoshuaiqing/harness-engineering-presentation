# Keynote Presentation Redesign Design

**Goal**

Rework the existing presentation website into a keynote-style stage deck that feels intentional, presentation-first, and visually disciplined while preserving the existing slide content model and keyboard/scroll navigation.

**Context**

The current app already has the right information architecture: a linear deck, persistent progress navigation, article-derived slides, and keyboard shortcuts. The weakness is presentation language. It currently reads as a polished webpage with translucent cards, auxiliary controls, and public speaker-note support. For a live talk, that weakens hierarchy and exposes artifacts that belong to the presenter workflow instead of the audience-facing surface.

The redesign should keep the implementation simple and local to the current Vite + React stack. No new library is required. The existing components are small and sufficient; the main opportunity is to tighten framing, hierarchy, spacing, and public-facing behavior.

## Design Direction

The chosen direction is a keynote-stage deck.

This means:

- Off-black stage environment instead of warm paper
- Strong contrast between shell and slide frames
- Left-aligned, oversized but controlled headings
- Cleaner navigation chrome with less “application UI” feel
- Public website contains only audience-facing content
- Slides feel like authored frames, not stacked website cards

The experience should resemble a live presentation companion page rather than a scrolling article or executive microsite.

## User Experience

### Header

The header becomes a restrained title bar rather than a utility panel. It should establish context quickly:

- small kicker for the talk context
- strong talk title
- short metadata line for article attribution and navigation hint
- one outbound source link only

The current “show speaker notes” control is removed entirely. Speaker notes remain available only in source content for authoring purposes, not in the public render tree.

### Progress Navigation

The progress rail stays because it is useful for both live navigation and self-guided reading, but it should become subtler and more stage-like:

- slimmer visual footprint
- stronger active state
- lower-contrast inactive states
- numeric cue remains
- no oversized app-button treatment

On mobile, it should wrap into a compact ribbon without dominating the viewport.

### Slides

Each slide becomes a cinematic frame:

- dark surface
- generous internal spacing
- a clear top information row
- a dominant copy column
- a secondary signal column for diagrams or metrics

The layout should feel asymmetrical on desktop and collapse cleanly to one column on mobile. The typography carries most of the drama, not decoration.

Slides should still stack vertically for scroll navigation, but each should feel distinct enough to read as a discrete deck panel.

### Diagram And Stats Treatment

Diagrams and metrics should read like production cues or side-stage instrumentation rather than generic cards.

- diagrams use thin dividers, restrained capsules, and ordered flow
- stats use bolder monospace/value treatment
- surfaces remain subordinate to the main title/copy hierarchy

This preserves information density without drifting into dashboard aesthetics.

## Visual System

### Palette

Use a consistent dark keynote palette:

- background: charcoal/off-black
- slide surfaces: deep slate with subtle tonal variation
- text: warm white / cool gray hierarchy
- accent: one restrained warm copper-red carried over from the current project lineage

No purple, neon blue, or glow-heavy gradients. Visual interest should come from tonal layering, edge highlights, and quiet spotlight effects.

### Typography

Keep the current local font stack if no premium font package is installed, but bias presentation toward:

- tightly tracked display headlines
- smaller uppercase metadata
- cleaner lead paragraphs
- monospace for numbers and slide indexing

The title treatment should feel expensive without becoming oversized marketing text.

### Materiality

Avoid generic “floating glass card” styling.

Use:

- 1px restrained borders
- large-radius slide frames
- subtle interior highlights
- soft spotlight gradients anchored to corners
- minimal shadows tinted toward the dark environment

## Behavioral Changes

### Public Speaker Notes Removal

Speaker notes are no longer rendered anywhere in the public UI.

Implementation implications:

- remove notes toggle state and button
- remove notes panel from the DOM
- keep `note` fields in slide content for future author workflows unless cleanup is needed later

### Navigation

Keep current keyboard behavior:

- Arrow Up / Down
- Page Up / Down
- Home / End

Keep intersection-driven active slide tracking and smooth scrolling. These behaviors already align with the keynote use case.

## Component Boundaries

Existing structure remains appropriate:

- `App.jsx` owns navigation state and shell framing
- `ProgressRail.jsx` remains dedicated to slide jump controls
- `SlideDeck.jsx` owns slide rendering layout
- `DiagramPanel.jsx` stays isolated for flow rendering
- `slides.js` remains unchanged except for optional future metadata additions

This redesign should favor refactoring component markup only where needed for the keynote framing. No large structural rewrite is necessary.

## Testing Strategy

Add or update tests to lock in the public behavior:

- app still renders title and representative slide headings
- speaker notes are absent from the public UI
- no “show speaker notes” button exists
- source link remains available

Build verification should confirm the CSS and markup changes compile cleanly.

## Risks And Mitigations

### Risk: Over-styling hurts readability

Mitigation:

- keep one accent color
- use strong contrast
- avoid decorative motion and excessive blur

### Risk: Dark theme reduces legibility on smaller screens

Mitigation:

- preserve generous line-height
- maintain a strict mobile single-column layout
- keep lead text widths controlled

### Risk: Presentation still feels like a webpage

Mitigation:

- reduce chrome
- remove public notes
- strengthen slide framing and typography
- make supporting panels subordinate rather than equal-weight cards

## Success Criteria

The redesign is successful if:

- the site reads immediately as a keynote deck rather than a content page
- speaker notes are not visible anywhere on the public website
- desktop slides feel authored and high-contrast
- mobile layout remains clean and navigable
- existing navigation model still works without retraining the viewer
