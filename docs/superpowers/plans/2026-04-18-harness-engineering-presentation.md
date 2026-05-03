# Harness Engineering Presentation Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a React/Vite presentation site that turns the OpenAI harness engineering article into an 8-slide browser-native deck with speaker notes.

**Architecture:** Keep the app as a small single-route React application. Store slide content in structured data, render it through reusable presentation components, and verify the most important behaviors with component tests.

**Tech Stack:** React, Vite, Vitest, Testing Library, CSS

---

### Task 1: Scaffold the project

**Files:**
- Create: `package.json`
- Create: `index.html`
- Create: `vite.config.js`
- Create: `src/main.jsx`
- Create: `src/App.jsx`
- Create: `src/index.css`

- [ ] **Step 1: Create the base project files**
- [ ] **Step 2: Install dependencies**
- [ ] **Step 3: Run the default test/build entry points**

### Task 2: Add test harness

**Files:**
- Modify: `package.json`
- Create: `src/App.test.jsx`
- Create: `src/test/setup.js`

- [ ] **Step 1: Add Vitest and Testing Library config**
- [ ] **Step 2: Write failing tests for deck rendering and notes toggle**
- [ ] **Step 3: Run tests and confirm failure**

### Task 3: Build presentation data and UI

**Files:**
- Create: `src/content/slides.js`
- Create: `src/components/SlideDeck.jsx`
- Create: `src/components/ProgressRail.jsx`
- Create: `src/components/DiagramPanel.jsx`
- Modify: `src/App.jsx`
- Modify: `src/index.css`

- [ ] **Step 1: Add structured slide content from the article**
- [ ] **Step 2: Implement slide deck and reusable presentation components**
- [ ] **Step 3: Implement notes toggle and keyboard navigation**
- [ ] **Step 4: Run tests and make them pass**

### Task 4: Verify and polish

**Files:**
- Modify: `src/index.css`
- Modify: `src/App.jsx`

- [ ] **Step 1: Refine layout for desktop and mobile**
- [ ] **Step 2: Run full test suite**
- [ ] **Step 3: Run production build**
- [ ] **Step 4: Record final usage instructions in the completion note**
