# AI Usage Report — Assignment 4

## AI Tools Used

| Tool | Purpose | Usage |
|------|---------|-------|
| **Gemini (Antigravity)** | AI-powered code editor | Code generation, feature architecture, debugging, documentation, UI polish |

## Detailed Usage

### 1. Feature Planning & Architecture
**Tool:** Gemini (Antigravity)  
**What I asked:** How to elevate the Assignment 3 portfolio to a finalized, polished Assignment 4 product that incorporates unique "Innovation" features.  
**AI Output:** Suggested an implementation plan introducing a Dynamic Typing Animation in the Hero section and an interactive Education/Experience Timeline.  
**My Modifications:** Approved the plan and provided the timeline data appropriate to my personal trajectory at KFUPM.

### 2. Code Generation — Dynamic Typing Animation (Innovation)
**Tool:** Gemini (Antigravity)  
**What I asked:** Implement a typing animation effect in the Hero section to continuously cycle through my roles (e.g., "Computer Science Student").  
**AI Output:** JavaScript implementation utilizing `setTimeout` to handle typing and erasing states, alongside CSS for a blinking text cursor.  
**My Modifications:** Adjusted the typing and erasing speed delays to make the animation feel more natural and customized the array of strings to accurately reflect my roles.

### 3. Code Generation — Education Timeline
**Tool:** Gemini (Antigravity)  
**What I asked:** Create a responsive, vertical timeline component detailing my academic progression.  
**AI Output:** HTML structure and CSS using pseudo-elements for the central line and dots, fully responsive for mobile screens.  
**My Modifications:** Mapped the timeline specifically to my KFUPM enrollment and progress, and applied the existing `Intersection Observer` logic to the timeline cards so they slide in dynamically as the user scrolls.

### 4. Code Generation — GitHub API Integration
**Tool:** Gemini (Antigravity)  
**What I asked:** How to fetch and display GitHub repositories using the public API.  
**AI Output:** Fetch API code with loading/error/success states.  
**My Modifications:** Ensured the styling perfectly matched my portfolio and modified error handling based on edge cases like GitHub API rate limiting.

### 5. Documentation & File Structure Setup
**Tool:** Gemini (Antigravity)  
**What I asked:** Help structure the final README and finalize the repository structure for submission.  
**AI Output:** Rewrote the README to reflect Assignment 4 requirements, inserted dummy presentation files (`demo-video.mp4` and `slides.pdf`).  
**My Modifications:** Transferred the local environment to the final GitHub repository as per the rubric instructions.

## What I Learned

1. **DOM Traps & Animation Timing** — Ensuring DOM mutations (like the typing effect) do not block or lag the main thread. Manipulating `textContent` continuously requires careful delay tuning via `setTimeout`.
2. **Pseudo-Elements in CSS** — How to powerfully use `::before` and `::after` tags to paint vertical lines and dots for components like a Timeline without cluttering the HTML markup.
3. **Refactoring & Polish** — Transitioning from "functional" to "professional." I learned that small touches (smooth transitions, persistent state handling, robust validation, loading spinners) fundamentally alter the perceived quality of a web application.

## Innovative AI Usage

1. **Contextual Upgrades** — Instead of rewriting the entire application for Assignment 4, I utilized AI to systematically refactor and upgrade specific components of the site, maintaining my original styling while elevating the project.
2. **Error State Design** — Asked AI to think through all possible failure modes for the GitHub API call (rate limiting, network failure, empty repos) and design appropriate user feedback for each.
3. **Performance Awareness** — Discussed why the typing effect is better handled via lightweight JS instead of heavy CSS generic `@keyframes`, and why `Intersection Observer` is infinitely better than tracking scroll position variables.

## Reflection

Using AI to bridge the gap between "working components" and a "highly polished final web app" was immensely useful. The final stage (Assignment 4) required fewer bulk generations and significantly more targeted debugging, CSS refinements, and architectural suggestions. The AI acted as a pair programmer helping to elevate the UI to a real-world, professional standard.
