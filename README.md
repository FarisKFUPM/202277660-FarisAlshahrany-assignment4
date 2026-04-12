# Assignment 3 – Advanced Functionality

A responsive, interactive personal portfolio website built with HTML, CSS, and JavaScript. This project enhances [Assignment 2](https://github.com/FarisKFUPM/202277660-FarisAlshahrany-assignment2) by adding dynamic features, data handling, animations, and comprehensive error handling.

> **Live Demo:** [View on GitHub Pages](https://FarisKFUPM.github.io/202277660-FarisAlshahrany-assignment3/)

---

## Table of Contents

- [Features](#features)
- [Project Structure](#project-structure)
- [Setup Instructions](#setup-instructions)
- [Usage Guide](#usage-guide)
- [Technologies Used](#technologies-used)
- [Design Decisions](#design-decisions)
- [AI Usage Summary](#ai-usage-summary)
- [Author](#author)

---

## Features

### Core (from previous assignments)
- **Responsive Design** — Adapts to desktop, tablet, and mobile using Flexbox, Grid, and media queries
- **Dark/Light Mode** — Theme toggle with `localStorage` persistence
- **Dynamic Greeting** — Time-based greeting message (Good Morning / Afternoon / Evening)
- **Smooth Scrolling** — All anchor links scroll smoothly to their target sections

### New in Assignment 3

| Feature | Assignment Requirement | Description |
|---------|----------------------|-------------|
| 🔍 **Project Search & Filter** | Dynamic Content (§2) | Live search bar that filters projects as you type; shows "No projects found" empty state when no matches exist |
| 🎯 **Expandable Skills Section** | Dynamic Content (§2) | Three clickable skill categories (Languages, Frameworks, Tools) that expand/collapse with animated progress bars |
| 🐙 **GitHub API Integration** | Data Handling (§3) | Fetches and displays real GitHub repositories with loading spinner, error handling, and retry button |
| 💾 **localStorage Persistence** | Data Handling (§3) | Dark/light theme preference saved and restored across sessions |
| ✨ **Scroll Animations** | Animation (§4) | Sections fade-in and slide-in as you scroll using the Intersection Observer API |
| 🎨 **Enhanced Hover Effects** | Animation (§4) | Gradient backgrounds on project cards, animated buttons with shine effect, smooth transitions |
| 📝 **Enhanced Form Validation** | Error Handling (§5) | Real-time inline error messages on blur; email regex validation; animated toast notifications replace basic `alert()` |
| ⚠️ **Loading/Error/Empty States** | Error Handling (§5) | Loading spinner for API calls, friendly error messages with retry, "No results" for empty search |
| 📱 **Functional Mobile Menu** | UX Enhancement | Hamburger menu opens a slide-in navigation panel with overlay |
| ⬆️ **Back to Top Button** | UX Enhancement | Floating button appears on scroll for easy navigation back to the top |

---

## Project Structure

```
202277660-FarisAlshahrany-assignment3/
├── index.html                          # Main HTML page (single-page layout)
├── css/
│   └── styles.css                      # All styles, animations, themes, and responsive design
├── js/
│   └── script.js                       # All JavaScript: interactivity, API calls, validation
├── assets/
│   └── images/
│       └── profile.jpg                 # Profile photo
├── docs/
│   ├── ai-usage-report.md             # Detailed AI tools usage and learning reflection
│   └── technical-documentation.md     # Technical implementation details for each feature
├── .gitignore                          # Git ignore rules
└── README.md                           # This file
```

---

## Setup Instructions

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, or Edge)
- Git (to clone the repository)
- (Optional) VS Code with the [Live Server extension](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) for hot-reloading during development

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/FarisKFUPM/202277660-FarisAlshahrany-assignment3.git
   ```

2. **Navigate to the project directory:**
   ```bash
   cd 202277660-FarisAlshahrany-assignment3
   ```

3. **Open `index.html` in your browser:**
   - **Option A (Simple):** Double-click `index.html` in your file explorer
   - **Option B (Recommended for development):** Use VS Code with Live Server:
     1. Open the project folder in VS Code
     2. Right-click `index.html` → **"Open with Live Server"**
     3. The page will auto-refresh when you edit files

> **Note:** No build tools, npm install, or server setup required — this is a fully static site. All features work by simply opening the HTML file in a browser.

### Troubleshooting
- **GitHub repos not loading?** This uses the GitHub REST API, which has rate limits (60 requests/hour for unauthenticated users). If repos don't load, wait a few minutes and click "Try Again".
- **Profile image not showing?** Make sure the `assets/images/profile.jpg` file exists in the project directory.
- **Animations not working?** Ensure JavaScript is enabled in your browser and you're using a modern browser that supports Intersection Observer.

---

## Usage Guide

Here's how to interact with the main features:

| Feature | How to Use |
|---------|-----------|
| **Dark/Light Mode** | Click the 🌙/☀️ icon in the top-right of the navigation bar. Your preference is saved automatically. |
| **Skills Section** | Click on any skill category header (Languages, Frameworks, Tools) to expand or collapse it. Progress bars animate on expand. |
| **Project Search** | Type any keyword in the search bar above the Projects section. Cards filter in real-time. Use the ✕ button or "Clear Search" to reset. |
| **GitHub Repos** | Scroll to the GitHub section — repos load automatically. If loading fails, click "Try Again". |
| **Contact Form** | Fill in all fields and click "Send Message". Inline error messages appear for invalid fields. A toast notification confirms submission. |
| **Mobile Menu** | On screens smaller than 768px, click the hamburger (☰) icon to open the navigation panel. Click a link or the overlay to close it. |
| **Back to Top** | Scroll down the page; a purple arrow button appears in the bottom-right corner. Click it to smoothly scroll back to the top. |

---

## Technologies Used

| Technology | Purpose |
|-----------|---------|
| **HTML5** | Semantic structure (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`) |
| **CSS3** | Custom Properties for theming, Flexbox & Grid for layout, `@keyframes` & `transition` for animations |
| **JavaScript (ES6+)** | Intersection Observer, Fetch API, localStorage, event handling, DOM manipulation |
| **GitHub REST API** | Dynamic data fetching for repository information |
| **Google Fonts** | Inter typeface for clean, modern typography |
| **Font Awesome 6** | Icon library for UI icons |

---

## Design Decisions

1. **Vanilla JS over frameworks** — Kept the project lightweight and dependency-free; no React or jQuery needed for this scope.
2. **Intersection Observer over scroll events** — More performant for scroll-triggered effects; avoids layout thrashing from repeated scroll calculations.
3. **Toast notifications over alert()** — Modern UX pattern that doesn't block the UI thread; provides non-intrusive feedback.
4. **CSS Custom Properties for theming** — Makes Dark/Light mode simple without duplicating styles; one toggle changes all colors site-wide.
5. **Progressive enhancement** — Core content is accessible even if JavaScript fails; animations are non-essential enhancements.

---

## AI Usage Summary

AI tools (**Gemini/Antigravity**) were used to assist with:
- Feature planning and architecture design
- Code generation for skills section, GitHub API integration, form validation, and scroll animations
- Code review for accessibility and performance improvements
- Documentation structure and writing

All AI-generated code was **reviewed, understood, and modified** to fit the project's specific requirements. 

Full details, including what was asked, what was generated, what was modified, and what was learned, are documented in [docs/ai-usage-report.md](docs/ai-usage-report.md).

---

## Author

**Faris Alshahrany** — KFUPM Computer Science Student (ID: 202277660)
