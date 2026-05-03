# Keynote Presentation Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rework the public presentation app into a keynote-style deck and remove public speaker notes while preserving existing slide navigation.

**Architecture:** Keep the existing Vite + React component structure and article-derived content model. Focus changes in `App.jsx`, `SlideDeck.jsx`, and `index.css`, with tests updated first to enforce the new public behavior before the visual rewrite.

**Tech Stack:** React 19, Vite 8, Vitest, Testing Library, plain CSS

---

### Task 1: Lock Public Behavior With Tests

**Files:**
- Modify: `src/App.test.jsx`
- Test: `src/App.test.jsx`

- [ ] **Step 1: Write the failing test for note removal**

Add a test asserting:

```jsx
expect(screen.queryByRole('button', { name: /speaker notes/i })).not.toBeInTheDocument()
expect(screen.queryByText(/^speaker notes$/i)).not.toBeInTheDocument()
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- src/App.test.jsx`
Expected: FAIL because the current app still renders the speaker notes toggle and panel behavior.

- [ ] **Step 3: Write the updated expectation for public chrome**

Update the suite so it verifies:

```jsx
expect(screen.getByRole('link', { name: /view source article/i })).toBeInTheDocument()
expect(screen.getByRole('heading', { name: /repo as system of record/i })).toBeInTheDocument()
```

- [ ] **Step 4: Run test to verify the suite still captures intended behavior**

Run: `npm test -- src/App.test.jsx`
Expected: still FAIL overall because the note-removal assertions should fail before implementation.

### Task 2: Remove Public Speaker Notes And Simplify Shell Markup

**Files:**
- Modify: `src/App.jsx`
- Test: `src/App.test.jsx`

- [ ] **Step 1: Write the minimal implementation plan into code changes**

Remove:

- `showNotes` state
- notes toggle button
- speaker notes `<aside>`

Keep:

- presentation title
- source link
- footer guidance
- keyboard and intersection navigation

- [ ] **Step 2: Implement the minimal code in `src/App.jsx`**

Target shape:

```jsx
const [activeIndex, setActiveIndex] = useState(0)
```

and no `showNotes` branch in the returned JSX.

- [ ] **Step 3: Run test to verify it passes**

Run: `npm test -- src/App.test.jsx`
Expected: PASS after note-removal behavior is implemented.

### Task 3: Restage Slide Markup For A Keynote Layout

**Files:**
- Modify: `src/components/SlideDeck.jsx`
- Modify: `src/components/DiagramPanel.jsx`
- Test: `src/App.test.jsx`

- [ ] **Step 1: Adjust markup for keynote framing**

Update slide structure to support:

- a stronger top meta row
- a copy column with title, lead, and bullets
- a secondary aside column for diagrams/stats
- optional slide index treatment and supporting caption classes if needed

- [ ] **Step 2: Keep semantics stable**

Retain:

- `section` per slide
- `h2` per slide title
- accessible labels for diagram panels and progress navigation

- [ ] **Step 3: Run tests to verify no semantic regressions**

Run: `npm test -- src/App.test.jsx`
Expected: PASS

### Task 4: Rewrite CSS Into A Dark Keynote Visual System

**Files:**
- Modify: `src/index.css`
- Test: `src/App.test.jsx`

- [ ] **Step 1: Replace the root visual tokens**

Define keynote-style variables for:

- charcoal background
- deep slide panels
- restrained copper accent
- light text hierarchy
- subtle spotlight/highlight surfaces

- [ ] **Step 2: Restyle shell and header**

Implement:

- darker full-app stage background
- restrained title bar
- simplified action area
- improved footer hierarchy

- [ ] **Step 3: Restyle rail, slides, diagrams, and stats**

Implement:

- understated progress rail
- cinematic slide frames
- stronger headline scale
- refined bullet styling
- side-stage instrumentation feel for diagrams and metrics

- [ ] **Step 4: Preserve mobile collapse**

Ensure:

- one-column slide layout below tablet widths
- compact rail behavior
- readable title scale and spacing on narrow screens

- [ ] **Step 5: Run tests to confirm no rendering contract broke**

Run: `npm test -- src/App.test.jsx`
Expected: PASS

### Task 5: Verify Build Output

**Files:**
- Modify: none
- Test: app build output

- [ ] **Step 1: Run full test suite**

Run: `npm test`
Expected: PASS

- [ ] **Step 2: Run production build**

Run: `npm run build`
Expected: PASS with Vite build output and no CSS/import errors.

- [ ] **Step 3: Manually sanity-check the generated app locally if needed**

Run: `npm run preview`
Expected: keynote-style presentation UI with no public speaker notes.
