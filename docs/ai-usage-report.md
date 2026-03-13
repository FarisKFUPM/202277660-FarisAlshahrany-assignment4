# AI Usage Report — Assignment 2

## AI Tools Used

| Tool | Purpose | Usage |
|------|---------|-------|
| **Gemini (Antigravity)** | AI-powered code editor | Code generation, feature architecture, debugging, documentation |

## Detailed Usage

### 1. Feature Planning & Architecture
**Tool:** Gemini (Antigravity)  
**What I asked:** How to structure the new interactive features for Assignment 2 while building on the existing Assignment 1 codebase.  
**AI Output:** Suggested an implementation plan covering project search/filter, GitHub API integration, Intersection Observer for scroll animations, and toast notifications for form feedback.  
**My Modifications:** Reviewed the plan, adjusted feature scope (removed overly complex features), and ensured the approach fit the assignment requirements. Selected which specific interactive features to implement based on grading criteria.

### 2. Code Generation — Skills Section
**Tool:** Gemini (Antigravity)  
**What I asked:** Generate expandable/collapsible skill categories with animated progress bars.  
**AI Output:** HTML structure for skill categories with click handlers and CSS max-height transitions.  
**My Modifications:** Customized the skill data (languages, frameworks, tools) to match my actual skill set and adjusted progress bar percentages to accurately reflect my proficiency levels.

### 3. Code Generation — GitHub API Integration
**Tool:** Gemini (Antigravity)  
**What I asked:** How to fetch and display GitHub repositories using the public API.  
**AI Output:** Fetch API code with loading/error/success states and repo card rendering.  
**My Modifications:** Changed the GitHub username to match my account (`FarisKFUPM`), added language color mapping, added proper error messages, and styled the repo cards to match my portfolio's design system. Understood how `async/await` and `fetch()` work through this process.

### 4. Code Generation — Form Validation
**Tool:** Gemini (Antigravity)  
**What I asked:** Replace the basic `alert()` form feedback with inline validation and toast notifications.  
**AI Output:** Validation function with regex for email, inline error spans, and toast notification system.  
**My Modifications:** Adjusted validation rules (minimum lengths, error messages), styled error states to match the design, and added real-time validation on blur events. Learned about form validation patterns and regex.

### 5. Code Generation — Scroll Animations
**Tool:** Gemini (Antigravity)  
**What I asked:** Implement scroll-triggered animations using modern browser APIs.  
**AI Output:** Intersection Observer implementation with fade-in and slide-in CSS classes.  
**My Modifications:** Adjusted animation thresholds, added configurable delays via data attributes, and applied animations selectively to sections and elements. Learned how Intersection Observer works compared to scroll event listeners.

### 6. Code Review & Debugging
**Tool:** Gemini (Antigravity)  
**What I asked:** Review the complete code for bugs, accessibility issues, and performance.  
**AI Output:** Suggestions for adding `aria-expanded` attributes, `novalidate` on the form, keyboard accessibility for the mobile menu, and proper `rel="noopener"` on external links.  
**My Modifications:** Applied relevant suggestions and understood the reasoning behind each accessibility improvement.

### 7. Documentation Writing
**Tool:** Gemini (Antigravity)  
**What I asked:** Help structure the README, technical documentation, and this AI usage report.  
**AI Output:** Drafted sections for each document.  
**My Modifications:** Rewrote sections in my own voice, ensured accuracy of technical descriptions, and added project-specific details.

## What I Learned

1. **Intersection Observer API** — More efficient than scroll event listeners for triggering animations; doesn't cause layout thrashing. The observer pattern (register once, get callbacks) is fundamentally different from polling (check every scroll event).
2. **Fetch API & async/await** — How to make HTTP requests to external APIs and handle the three states (loading, success, error) gracefully. Understanding that `fetch()` doesn't reject on HTTP errors (only on network failures) was a key insight.
3. **CSS Transitions vs Animations** — When to use `transition` (triggered by state changes like `:hover` or class toggles) vs `@keyframes` (for continuous/looping effects like the floating profile image).
4. **Form Validation Patterns** — Real-time validation on `blur` provides better UX than only validating on submit. Regex `/^[^\s@]+@[^\s@]+\.[^\s@]+$/` validates email format without being overly strict.
5. **localStorage** — How to persist user preferences (theme choice) across page reloads. Understanding the same-origin policy and that localStorage stores everything as strings.
6. **Accessibility** — Importance of `aria-expanded` for screen readers, `aria-label` for icon-only buttons, and using `<button>` instead of `<div>` for interactive elements.

## Innovative AI Usage

Beyond basic code generation, I used AI in creative ways:

1. **Architecture-first approach** — Instead of asking AI to write complete features, I first asked it to explain different *approaches* (e.g., Intersection Observer vs. scroll listeners, `max-height` vs. `scrollHeight` for expand/collapse) so I could make informed decisions.
2. **Accessibility audit** — Used AI to review the entire codebase for accessibility issues, which surfaced non-obvious improvements like adding `rel="noopener"` on external links and using `<button>` instead of `<div>` for clickable elements.
3. **Error state design** — Asked AI to think through all possible failure modes for the GitHub API call (rate limiting, network failure, empty repos, invalid username) and design appropriate user feedback for each.
4. **Learning-driven prompts** — For each feature, I asked "Why does this approach work better than alternatives?" which deepened my understanding beyond just getting working code.

## Reflection

AI tools significantly accelerated my development process, especially for boilerplate code and learning new APIs (like Intersection Observer and Fetch). However, I found it essential to:
- Understand every line of generated code before using it
- Modify outputs to fit my specific design and requirements
- Test thoroughly, as AI-generated code sometimes had edge cases that needed fixing

The most valuable aspect was using AI as a **learning tool** — asking it to explain *why* certain approaches work, not just *how* to implement them.

