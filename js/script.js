document.addEventListener('DOMContentLoaded', () => {
    // ==========================================
    // 1. Dark/Light Mode Toggle (localStorage)
    // ==========================================
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;
    const icon = themeToggle.querySelector('i');

    const currentTheme = localStorage.getItem('theme');
    if (currentTheme) {
        body.setAttribute('data-theme', currentTheme);
        if (currentTheme === 'dark') {
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
        }
    }

    themeToggle.addEventListener('click', () => {
        let theme = 'light';
        if (body.getAttribute('data-theme') === 'dark') {
            body.removeAttribute('data-theme');
            icon.classList.remove('fa-sun');
            icon.classList.add('fa-moon');
        } else {
            body.setAttribute('data-theme', 'dark');
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
            theme = 'dark';
        }
        localStorage.setItem('theme', theme);
    });

    // ==========================================
    // 2. Dynamic Greeting (time-based + visitor name)
    // ==========================================
    const greetingElement = document.getElementById('greeting');
    const hour = new Date().getHours();
    let greetingText = 'Hello';

    if (hour < 12) {
        greetingText = 'Good Morning';
    } else if (hour < 18) {
        greetingText = 'Good Afternoon';
    } else {
        greetingText = 'Good Evening';
    }

    // Check if visitor name is saved in localStorage
    const savedVisitorName = localStorage.getItem('visitorName');
    if (savedVisitorName) {
        greetingElement.textContent = `${greetingText}, ${savedVisitorName}! I'm`;
    } else {
        greetingElement.textContent = `${greetingText}, I'm`;
    }

    // ==========================================
    // 3. Mobile Navigation Menu
    // ==========================================
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('nav-links');
    const overlay = document.getElementById('mobile-nav-overlay');
    const hamburgerIcon = hamburger.querySelector('i');

    function toggleMobileMenu() {
        navLinks.classList.toggle('active');
        overlay.classList.toggle('active');
        if (navLinks.classList.contains('active')) {
            hamburgerIcon.classList.remove('fa-bars');
            hamburgerIcon.classList.add('fa-times');
        } else {
            hamburgerIcon.classList.remove('fa-times');
            hamburgerIcon.classList.add('fa-bars');
        }
    }

    hamburger.addEventListener('click', toggleMobileMenu);
    overlay.addEventListener('click', toggleMobileMenu);

    // Close mobile menu when a link is clicked
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            if (navLinks.classList.contains('active')) {
                toggleMobileMenu();
            }
        });
    });

    // ==========================================
    // 4. Skills Section — Expand / Collapse
    // ==========================================
    const skillCategories = document.querySelectorAll('.skill-category');

    skillCategories.forEach(category => {
        const header = category.querySelector('.skill-header');
        header.addEventListener('click', () => {
            const isExpanded = category.classList.contains('expanded');
            category.classList.toggle('expanded');
            header.setAttribute('aria-expanded', !isExpanded);

            // Animate skill bars when expanded
            if (!isExpanded) {
                const fills = category.querySelectorAll('.skill-fill');
                fills.forEach(fill => {
                    const level = fill.getAttribute('data-level');
                    setTimeout(() => {
                        fill.style.width = level + '%';
                    }, 100);
                });
            }
        });
    });

    // ==========================================
    // 5. Project Search / Filter
    // ==========================================
    const searchInput = document.getElementById('project-search');
    const searchClear = document.getElementById('search-clear');
    const projectCards = document.querySelectorAll('.project-card');
    const noProjectsMsg = document.getElementById('no-projects-message');
    const clearSearchBtn = document.getElementById('clear-search-btn');
    const projectsGrid = document.getElementById('projects-grid');

    function filterProjects(query) {
        query = query.toLowerCase().trim();
        let visibleCount = 0;

        projectCards.forEach(card => {
            const title = card.querySelector('h3').textContent.toLowerCase();
            const description = card.querySelector('p').textContent.toLowerCase();
            const tags = (card.getAttribute('data-tags') || '').toLowerCase();
            const match = title.includes(query) || description.includes(query) || tags.includes(query);

            if (match) {
                card.classList.remove('card-hidden');
                visibleCount++;
            } else {
                card.classList.add('card-hidden');
            }
        });

        // Show/hide empty state
        if (visibleCount === 0 && query.length > 0) {
            noProjectsMsg.classList.remove('hidden');
            projectsGrid.style.display = 'none';
        } else {
            noProjectsMsg.classList.add('hidden');
            projectsGrid.style.display = '';
        }

        // Show/hide clear button
        if (query.length > 0) {
            searchClear.classList.remove('hidden');
        } else {
            searchClear.classList.add('hidden');
        }
    }

    searchInput.addEventListener('input', (e) => {
        filterProjects(e.target.value);
    });

    function clearSearch() {
        searchInput.value = '';
        filterProjects('');
        searchInput.focus();
    }

    searchClear.addEventListener('click', clearSearch);
    clearSearchBtn.addEventListener('click', clearSearch);

    // ==========================================
    // 5b. Project Sorting (Assignment 3 — Complex Logic)
    // ==========================================
    const sortSelect = document.getElementById('project-sort');

    function sortProjects(criteria) {
        const cards = Array.from(projectsGrid.querySelectorAll('.project-card'));

        cards.sort((a, b) => {
            switch (criteria) {
                case 'name-asc':
                    return a.querySelector('h3').textContent.localeCompare(b.querySelector('h3').textContent);
                case 'name-desc':
                    return b.querySelector('h3').textContent.localeCompare(a.querySelector('h3').textContent);
                case 'date-newest':
                    return new Date(b.dataset.date) - new Date(a.dataset.date);
                case 'date-oldest':
                    return new Date(a.dataset.date) - new Date(b.dataset.date);
                default: // default order
                    return parseInt(a.dataset.order) - parseInt(b.dataset.order);
            }
        });

        // Re-append sorted cards to the grid
        cards.forEach(card => projectsGrid.appendChild(card));
    }

    sortSelect.addEventListener('change', (e) => {
        sortProjects(e.target.value);
    });

    // ==========================================
    // 6. GitHub API — Fetch & Display Repos
    // ==========================================
    const reposLoading = document.getElementById('repos-loading');
    const reposError = document.getElementById('repos-error');
    const reposErrorMsg = document.getElementById('repos-error-message');
    const reposGrid = document.getElementById('repos-grid');
    const reposRetry = document.getElementById('repos-retry');

    // Language colors for GitHub
    const langColors = {
        JavaScript: '#f1e05a', Python: '#3572A5', Java: '#b07219',
        HTML: '#e34c26', CSS: '#563d7c', TypeScript: '#3178c6',
        'C++': '#f34b7d', C: '#555555', Shell: '#89e051',
        Jupyter: '#DA5B0B', default: '#8b8b8b'
    };

    function createRepoCard(repo) {
        const card = document.createElement('div');
        card.className = 'repo-card';

        const langColor = langColors[repo.language] || langColors.default;
        const description = repo.description || 'No description provided.';
        const updatedDate = new Date(repo.updated_at).toLocaleDateString('en-US', {
            month: 'short', day: 'numeric', year: 'numeric'
        });

        card.innerHTML = `
            <div class="repo-card-header">
                <i class="fas fa-book"></i>
                <a href="${repo.html_url}" target="_blank" rel="noopener">${repo.name}</a>
            </div>
            <p class="repo-card-description">${description}</p>
            <div class="repo-card-meta">
                ${repo.language ? `<span><span class="repo-language-dot" style="background:${langColor}"></span> ${repo.language}</span>` : ''}
                <span><i class="fas fa-star"></i> ${repo.stargazers_count}</span>
                <span><i class="fas fa-code-branch"></i> ${repo.forks_count}</span>
                <span><i class="fas fa-clock"></i> ${updatedDate}</span>
            </div>
        `;
        return card;
    }

    async function fetchRepos() {
        reposLoading.classList.remove('hidden');
        reposError.classList.add('hidden');
        reposGrid.classList.add('hidden');
        reposGrid.innerHTML = '';

        try {
            const response = await fetch(
                'https://api.github.com/users/FarisKFUPM/repos?sort=updated&per_page=6'
            );

            if (!response.ok) {
                throw new Error(`GitHub API returned ${response.status}`);
            }

            const repos = await response.json();

            if (repos.length === 0) {
                reposLoading.classList.add('hidden');
                reposError.classList.remove('hidden');
                reposErrorMsg.textContent = 'No public repositories found.';
                return;
            }

            repos.forEach(repo => {
                reposGrid.appendChild(createRepoCard(repo));
            });

            reposLoading.classList.add('hidden');
            reposGrid.classList.remove('hidden');

        } catch (error) {
            console.error('Failed to fetch repos:', error);
            reposLoading.classList.add('hidden');
            reposError.classList.remove('hidden');
            reposErrorMsg.textContent = 'Could not load repositories. Please check your connection and try again.';
        }
    }

    reposRetry.addEventListener('click', fetchRepos);
    fetchRepos();

    // ==========================================
    // 7. Toast Notifications
    // ==========================================
    const toastContainer = document.getElementById('toast-container');

    function showToast(message, type = 'success') {
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        const iconClass = type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle';
        toast.innerHTML = `<i class="fas ${iconClass}"></i><span>${message}</span>`;
        toastContainer.appendChild(toast);

        // Auto-remove after 4 seconds
        setTimeout(() => {
            toast.classList.add('toast-removing');
            setTimeout(() => toast.remove(), 300);
        }, 4000);
    }

    // ==========================================
    // 8. Contact Form — Validation & Feedback
    // ==========================================
    const contactForm = document.getElementById('contact-form');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');

    const nameError = document.getElementById('name-error');
    const emailError = document.getElementById('email-error');
    const messageError = document.getElementById('message-error');

    function validateField(input, errorEl, rules) {
        const value = input.value.trim();
        let errorMsg = '';

        if (rules.required && value === '') {
            errorMsg = rules.requiredMsg || 'This field is required.';
        } else if (rules.minLength && value.length < rules.minLength) {
            errorMsg = `Must be at least ${rules.minLength} characters.`;
        } else if (rules.pattern && !rules.pattern.test(value)) {
            errorMsg = rules.patternMsg || 'Invalid format.';
        }

        if (errorMsg) {
            input.classList.add('input-error');
            input.classList.remove('input-success');
            errorEl.textContent = errorMsg;
            errorEl.classList.add('visible');
            return false;
        } else if (value !== '') {
            input.classList.remove('input-error');
            input.classList.add('input-success');
            errorEl.textContent = '';
            errorEl.classList.remove('visible');
            return true;
        } else {
            input.classList.remove('input-error', 'input-success');
            errorEl.textContent = '';
            errorEl.classList.remove('visible');
            return true;
        }
    }

    const nameRules = { required: true, requiredMsg: 'Please enter your name.', minLength: 2 };
    const emailRules = {
        required: true, requiredMsg: 'Please enter your email.',
        pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        patternMsg: 'Please enter a valid email address.'
    };
    const messageRules = { required: true, requiredMsg: 'Please enter a message.', minLength: 10 };

    // Real-time validation on blur
    nameInput.addEventListener('blur', () => validateField(nameInput, nameError, nameRules));
    emailInput.addEventListener('blur', () => validateField(emailInput, emailError, emailRules));
    messageInput.addEventListener('blur', () => validateField(messageInput, messageError, messageRules));

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const isNameValid = validateField(nameInput, nameError, nameRules);
        const isEmailValid = validateField(emailInput, emailError, emailRules);
        const isMessageValid = validateField(messageInput, messageError, messageRules);

        if (isNameValid && isEmailValid && isMessageValid) {
            const name = nameInput.value.trim();
            console.log('Form Submitted:', {
                name, email: emailInput.value.trim(), message: messageInput.value.trim()
            });

            showToast(`Thanks, ${name}! Your message has been sent.`, 'success');
            contactForm.reset();

            // Remove success styling
            [nameInput, emailInput, messageInput].forEach(input => {
                input.classList.remove('input-success', 'input-error');
            });
        } else {
            showToast('Please fix the errors in the form.', 'error');
        }
    });

    // ==========================================
    // 9. Scroll Animations (Intersection Observer)
    // ==========================================
    const animatedElements = document.querySelectorAll('.animate-on-scroll');

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const delay = entry.target.getAttribute('data-delay') || 0;
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, parseInt(delay));
                scrollObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    animatedElements.forEach(el => scrollObserver.observe(el));

    // ==========================================
    // 10. Back to Top Button
    // ==========================================
    const backToTop = document.getElementById('back-to-top');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 400) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });

    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // ==========================================
    // 11. Smooth Scrolling for Anchor Links
    // ==========================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // ==========================================
    // 12. Welcome Modal (Assignment 3 — State Management)
    // ==========================================
    const welcomeModal = document.getElementById('welcome-modal');
    const visitorNameInput = document.getElementById('visitor-name-input');
    const visitorNameError = document.getElementById('visitor-name-error');
    const modalSaveBtn = document.getElementById('modal-save');
    const modalSkipBtn = document.getElementById('modal-skip');

    // Show modal only if visitor hasn't set their name yet
    if (!localStorage.getItem('visitorName') && !sessionStorage.getItem('modalDismissed')) {
        // Delay slightly so page loads first
        setTimeout(() => {
            welcomeModal.classList.remove('hidden');
            visitorNameInput.focus();
        }, 800);
    }

    function closeModal() {
        welcomeModal.classList.add('hidden');
    }

    modalSaveBtn.addEventListener('click', () => {
        const name = visitorNameInput.value.trim();
        if (name.length < 2) {
            visitorNameError.textContent = 'Please enter at least 2 characters.';
            visitorNameError.classList.add('visible');
            visitorNameInput.classList.add('input-error');
            return;
        }
        // Save to localStorage and update greeting
        localStorage.setItem('visitorName', name);
        greetingElement.textContent = `${greetingText}, ${name}! I'm`;
        showToast(`Nice to meet you, ${name}! 👋`, 'success');
        closeModal();
    });

    modalSkipBtn.addEventListener('click', () => {
        sessionStorage.setItem('modalDismissed', 'true');
        closeModal();
    });

    // Close modal on overlay click
    welcomeModal.addEventListener('click', (e) => {
        if (e.target === welcomeModal) {
            sessionStorage.setItem('modalDismissed', 'true');
            closeModal();
        }
    });

    // Allow Enter key in modal input
    visitorNameInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            modalSaveBtn.click();
        }
    });

    // ==========================================
    // 13. Session Timer (Assignment 3 — Complex Logic)
    // ==========================================
    const sessionTimerEl = document.getElementById('session-timer');
    const sessionStart = Date.now();

    function updateSessionTimer() {
        const elapsed = Math.floor((Date.now() - sessionStart) / 1000);
        const minutes = Math.floor(elapsed / 60);
        const seconds = elapsed % 60;
        sessionTimerEl.textContent = `${minutes}m ${seconds}s`;
    }

    // Update every second
    setInterval(updateSessionTimer, 1000);

    // ==========================================
    // 14. Typing Animation (Assignment 4 — Innovation)
    // ==========================================
    const typedTextSpan = document.querySelector(".typed-text");
    const cursorSpan = document.querySelector(".cursor");

    const textArray = ["Computer Science Student", "Software Developer", "Problem Solver"];
    const typingDelay = 100;
    const erasingDelay = 50;
    const newTextDelay = 2000;
    let textArrayIndex = 0;
    let charIndex = 0;

    function type() {
        if (!typedTextSpan) return;
        if (charIndex < textArray[textArrayIndex].length) {
            if(!cursorSpan.classList.contains("typing")) cursorSpan.classList.add("typing");
            typedTextSpan.textContent += textArray[textArrayIndex].charAt(charIndex);
            charIndex++;
            setTimeout(type, typingDelay);
        } 
        else {
            cursorSpan.classList.remove("typing");
            setTimeout(erase, newTextDelay);
        }
    }

    function erase() {
        if (!typedTextSpan) return;
        if (charIndex > 0) {
            if(!cursorSpan.classList.contains("typing")) cursorSpan.classList.add("typing");
            typedTextSpan.textContent = textArray[textArrayIndex].substring(0, charIndex-1);
            charIndex--;
            setTimeout(erase, erasingDelay);
        } 
        else {
            cursorSpan.classList.remove("typing");
            textArrayIndex++;
            if(textArrayIndex >= textArray.length) textArrayIndex = 0;
            setTimeout(type, typingDelay + 1100);
        }
    }

    if(textArray.length) setTimeout(type, newTextDelay + 250);

});
