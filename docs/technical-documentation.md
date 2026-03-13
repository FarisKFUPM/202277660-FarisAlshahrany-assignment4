# Technical Documentation — Assignment 2

## Overview
This document details the technical implementation of the interactive portfolio website, building upon Assignment 1. The project is a static website enhanced with dynamic JavaScript features, external API integration, and modern CSS animations.

## Architecture
- **HTML5** — Semantic structure with accessibility attributes (`aria-expanded`, `aria-label`, `novalidate`)
- **CSS3** — Custom Properties (theming), Flexbox/Grid (layout), `@keyframes` and `transition` (animations)
- **JavaScript (ES6+)** — Intersection Observer, Fetch API, localStorage, DOM manipulation

## Key Features Implementation

### 1. Dark/Light Mode (localStorage)
- CSS Variables defined in `:root` (light) and `[data-theme="dark"]` (dark)
- `localStorage.getItem('theme')` on page load to restore preference
- `localStorage.setItem('theme', theme)` on toggle click
- Icon switches between `fa-moon` and `fa-sun`

### 2. Project Search & Filter
- Listens for `input` event on search field
- Matches query against project title, description text, and `data-tags` attribute
- Shows/hides cards by toggling `.card-hidden` class (CSS handles opacity/transform)
- Displays "No projects found" empty state when zero matches
- Clear button appears when search has text

### 3. GitHub API Integration
- **Endpoint:** `https://api.github.com/users/FarisKFUPM/repos?sort=updated&per_page=6`
- **States:** Loading (spinner) → Success (repo cards) → Error (message + retry button)
- **Error Handling:** `try/catch` with `response.ok` check; friendly error message displayed
- **Repo Cards:** Show name (linked), description, language (with color dot), stars, forks, last updated
- **Retry:** Click handler re-calls `fetchRepos()` on failure

### 4. Skills Section (Expand/Collapse)
- Each `.skill-category` has a clickable `.skill-header` button
- Click toggles `.expanded` class which animates `max-height` from 0 to 400px
- Skill progress bars animate their `width` via JavaScript `setTimeout` after expansion
- `aria-expanded` attribute updated for accessibility

### 5. Scroll Animations (Intersection Observer)
- Elements with `.animate-on-scroll` start with `opacity: 0` and a transform offset
- `IntersectionObserver` watches all animated elements with `threshold: 0.15`
- When element enters viewport, `.visible` class is added (triggers CSS transition)
- Observer `unobserve`s after first trigger (one-time animation)
- Optional `data-delay` attribute for staggered animations

### 6. Contact Form Validation
- `novalidate` attribute on form disables native browser validation
- Custom `validateField()` function checks: required, minLength, regex pattern
- Inline error messages (`.form-error`) appear with slide-down animation
- Input borders change color: red (`.input-error`) or green (`.input-success`)
- Validation triggers on both `blur` (real-time) and `submit`

### 7. Toast Notifications
- Container fixed at top-right of viewport (`z-index: 2000`)
- `showToast(message, type)` creates a new toast element dynamically
- Types: `success` (green) and `error` (red) with matching icons
- Slide-in animation via `@keyframes toastSlideIn`
- Auto-removes after 4 seconds with fade-out transition

### 8. Mobile Navigation
- Hamburger button toggles `.active` class on `.nav-links` (slides in from right)
- Overlay (`mobile-nav-overlay`) appears behind the menu
- Icon switches between `fa-bars` and `fa-times`
- Clicking a nav link or the overlay closes the menu

### 9. Back to Top Button
- Fixed position button, hidden by default (`opacity: 0`, `visibility: hidden`)
- Scroll event listener shows button when `window.scrollY > 400`
- Click scrolls to top with `window.scrollTo({ behavior: 'smooth' })`

## Code Quality
- **Semantic HTML:** `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`
- **Accessibility:** `aria-expanded`, `aria-label`, button elements for interactive controls
- **Comments:** Each JS feature block is clearly separated and documented
- **CSS Organization:** Grouped by component with section headers
- **No Dependencies:** Pure vanilla HTML/CSS/JS (except Google Fonts and Font Awesome CDN)

## Design Decisions

| Decision | Rationale |
|----------|-----------|
| **Vanilla JS (no frameworks)** | Minimizes page load time and keeps the project dependency-free. No build step required. |
| **CSS Custom Properties for theming** | Enables Dark/Light mode with a single data-attribute toggle; avoids duplicating entire stylesheets. |
| **Intersection Observer for scroll animations** | More performant than `scroll` event listeners — only fires when elements enter/exit the viewport, avoiding layout thrashing. |
| **Toast notifications over `alert()`** | Non-blocking UI pattern; doesn't freeze the browser thread. Auto-dismisses so users don't have to manually close. |
| **`novalidate` + custom validation** | Gives full control over validation UX (inline errors, real-time feedback) instead of relying on inconsistent browser-native validation. |
| **GitHub REST API (unauthenticated)** | Simple to use without requiring tokens. Trade-off: 60 req/hour rate limit, but acceptable for a portfolio site. |
| **`max-height` transition for expand/collapse** | Pure CSS approach for smooth expansion without JavaScript-computed heights; more maintainable than `scrollHeight` calculations. |

## File-by-File Breakdown

### `index.html` (250+ lines)
- Single-page layout with 6 sections: Hero, About, Skills, Projects, GitHub Repos, Contact
- Semantic HTML5 tags throughout: `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`
- Accessibility: `aria-expanded` on skill toggles, `aria-label` on buttons, `novalidate` on form
- `data-tags` attributes on project cards for search matching
- `data-delay` attributes for staggered scroll animations

### `css/styles.css` (350+ lines)
- CSS Custom Properties in `:root` and `[data-theme="dark"]` for full theming support
- Mobile-first responsive breakpoints at 768px and 480px
- Component-based organization: each feature has its own CSS block
- Animation classes: `.fade-in`, `.slide-in-left`, `.slide-in-right`, `.visible`
- State classes: `.input-error`, `.input-success`, `.card-hidden`, `.expanded`

### `js/script.js` (280+ lines)
- 11 distinct feature modules, each clearly commented and separated
- Event delegation and efficient DOM querying (query once, reuse references)
- Async/await pattern for API calls with proper error handling
- Intersection Observer with configurable threshold and delay support

## Browser Compatibility
- **Tested on:** Chrome, Firefox, Safari (latest versions)
- **Key APIs used:** Intersection Observer (supported in all modern browsers), Fetch API, CSS Custom Properties
- **Fallback:** If Intersection Observer is unavailable, elements will simply appear without animation

## Performance Considerations
- **No external JS libraries** — Zero JavaScript dependencies to download
- **CSS animations over JS animations** — Hardware-accelerated transforms and opacity for smooth 60fps animations
- **Lazy observation** — Intersection Observer only processes elements when they enter the viewport
- **Minimal DOM manipulation** — Class toggling instead of re-rendering HTML for state changes
