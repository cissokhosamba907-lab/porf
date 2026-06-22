(function () {
    // =============================================
    // DOM REFERENCES
    // =============================================
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-links a, .mobile-menu a');
    const mobileMenu = document.getElementById('mobileMenu');
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const scrollProgressBar = document.getElementById('scroll-progress-bar');
    const scrollToTopBtn = document.getElementById('scroll-to-top');
    const themeToggleBtn = document.getElementById('themeToggleBtn');
    const themeIcon = document.getElementById('themeIcon');
    const html = document.documentElement;
    const typingTextEl = document.getElementById('typingText');
    const contactForm = document.getElementById('contactForm');
    const testimonialTrack = document.getElementById('testimonialTrack');
    const testimonialDots = document.querySelectorAll('.testimonial-dot');
    const projectsGrid = document.getElementById('projectsGrid');
    const fadeElements = document.querySelectorAll('.fade-in');
    const skillBars = document.querySelectorAll('.skill-bar-fill');
    const counterNumbers = document.querySelectorAll('.counter-number');

    // =============================================
    // PROJECT DATA (6+ projects)
    // =============================================
    const projectsData = [
        {
            name: 'CloudDash SaaS', desc: 'Real-time analytics dashboard with interactive charts and team collaboration features.',
            tags: ['React', 'Next.js', 'PostgreSQL', 'WebSocket'], gradient: 'linear-gradient(135deg, #1e3a5f, #2563eb)',
            icon: '📊'
        },
        {
            name: 'API Gateway Pro', desc: 'High-performance API gateway handling 10M+ requests/day with rate limiting and caching.',
            tags: ['Go', 'Redis', 'Docker', 'Kubernetes'], gradient: 'linear-gradient(135deg, #1a3a2a, #059669)',
            icon: '🔌'
        },
        {
            name: 'ShopFlow E-commerce', desc: 'Full-featured e-commerce platform with cart, checkout, and payment integration.',
            tags: ['Next.js', 'Stripe', 'PostgreSQL', 'Tailwind'], gradient: 'linear-gradient(135deg, #3b1f4a, #7c3aed)',
            icon: '🛒'
        },
        {
            name: 'DevConnect Social', desc: 'Social networking platform for developers with real-time chat and project sharing.',
            tags: ['React', 'Node.js', 'Socket.io', 'MongoDB'],
            gradient: 'linear-gradient(135deg, #1f2a4a, #6366f1)', icon: '💬'
        },
        {
            name: 'TaskFlow Manager', desc: 'Project management tool with Kanban boards, Gantt charts, and team workflows.',
            tags: ['React', 'TypeScript', 'Node.js', 'PostgreSQL'], gradient: 'linear-gradient(135deg, #2a1f3a, #a855f7)',
            icon: '📋'
        },
        {
            name: 'PixelPerfect CMS', desc: 'Headless CMS with drag-and-drop page builder and media management.',
            tags: ['Next.js', 'GraphQL', 'AWS S3', 'Prisma'], gradient: 'linear-gradient(135deg, #1a2a3a, #22d3ee)',
            icon: '🖥️'
        },
    ];

    // Render project cards
    function renderProjects() {
        if (!projectsGrid) return;
        projectsGrid.innerHTML = projectsData
            .map(
                (p) => `
                        <div class="project-card fade-in">
                            <div class="project-image" data-gradient="${p.gradient}" aria-label="${p.name} screenshot">${p.icon}</div>
                            <div class="project-body">
                                <h3>${p.name}</h3>
                                <p>${p.desc}</p>
                                <div class="project-tags">${p.tags.map(t => `<span class="project-tag">${t}</span>`).join('')}</div>
                                <div class="project-links">
                                    <a href="#" class="btn btn-primary ripple-btn btn-sm"><i class="fa-solid fa-external-link-alt"></i> Live Demo</a>
                                    <a href="#" class="btn btn-outline ripple-btn btn-sm"><i class="fa-brands fa-github"></i> GitHub</a>
                                </div>
                            </div>
                        </div>`
            )
            .join('');
        // Re-attach fade-in observers to new cards
        setTimeout(initFadeInObserver, 100);
        // Re-attach ripple to new buttons
        setTimeout(initRippleEffects, 150);
    }
    renderProjects();
    // Apply gradients declared in data-gradient attributes to avoid inline template styles
    document.querySelectorAll('.project-image[data-gradient]').forEach(el => {
        try {
            el.style.background = el.getAttribute('data-gradient');
        } catch (e) {
            // ignore if any issue applying gradient
        }
    });

    // =============================================
    // THEME TOGGLE (Dark/Light Mode)
    // =============================================
    const savedTheme = localStorage.getItem('dev-profile-theme') || 'dark';
    html.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);

    themeToggleBtn.addEventListener('click', () => {
        const current = html.getAttribute('data-theme');
        const next = current === 'dark' ? 'light' : 'dark';
        html.setAttribute('data-theme', next);
        localStorage.setItem('dev-profile-theme', next);
        updateThemeIcon(next);
    });

    function updateThemeIcon(theme) {
        if (themeIcon) {
            themeIcon.className = theme === 'dark' ? 'fa-solid fa-moon' : 'fa-solid fa-sun';
        }
    }

    // =============================================
    // MOBILE MENU
    // =============================================
    hamburgerBtn.addEventListener('click', () => {
        const isOpen = mobileMenu.classList.toggle('open');
        hamburgerBtn.classList.toggle('active');
        hamburgerBtn.setAttribute('aria-expanded', isOpen);
        document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    // Close mobile menu when a link is clicked
    document.querySelectorAll('.mobile-menu a').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('open');
            hamburgerBtn.classList.remove('active');
            hamburgerBtn.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
        });
    });

    // =============================================
    // SCROLL PROGRESS BAR
    // =============================================
    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        scrollProgressBar.style.width = progress + '%';

        // Navbar shadow on scroll
        if (scrollTop > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Scroll-to-top button visibility
        if (scrollTop > 500) {
            scrollToTopBtn.classList.add('visible');
        } else {
            scrollToTopBtn.classList.remove('visible');
        }
    });

    // =============================================
    // SCROLL TO TOP
    // =============================================
    scrollToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // =============================================
    // ACTIVE NAV LINK HIGHLIGHT (Intersection Observer)
    // =============================================
    const sectionIds = ['home', 'about', 'skills', 'projects', 'experience', 'education', 'contact'];
    const sectionElements = sectionIds.map(id => document.getElementById(id)).filter(Boolean);

    const navObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const activeId = entry.target.id;
                    updateActiveNavLink(activeId);
                }
            });
        }, { rootMargin: '-40% 0px -55% 0px', threshold: 0 }
    );

    sectionElements.forEach(el => navObserver.observe(el));

    function updateActiveNavLink(activeId) {
        document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('data-section') === activeId) {
                link.classList.add('active');
            }
        });
    }

    // =============================================
    // FADE-IN ON SCROLL (Scroll Reveal)
    // =============================================
    function initFadeInObserver() {
        const els = document.querySelectorAll('.fade-in:not(.revealed)');
        const fadeObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('revealed');
                        fadeObserver.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
        );
        els.forEach(el => fadeObserver.observe(el));
    }
    initFadeInObserver();

    // =============================================
    // SKILL BAR ANIMATION (on scroll)
    // =============================================
    const skillBarObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const bar = entry.target;
                    const targetWidth = bar.getAttribute('data-width');
                    bar.style.width = targetWidth + '%';
                    skillBarObserver.unobserve(bar);
                }
            });
        }, { threshold: 0.5 }
    );
    skillBars.forEach(bar => skillBarObserver.observe(bar));

    // =============================================
    // ANIMATED COUNTERS
    // =============================================
    const counterObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const counter = entry.target;
                    const target = parseInt(counter.getAttribute('data-target'));
                    animateCounter(counter, target);
                    counterObserver.unobserve(counter);
                }
            });
        }, { threshold: 0.6 }
    );
    counterNumbers.forEach(c => counterObserver.observe(c));

    function animateCounter(el, target) {
        let current = 0;
        const duration = 1800;
        const stepTime = Math.max(Math.floor(duration / target), 16);
        const increment = Math.ceil(target / (duration / stepTime));

        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            el.textContent = current;
        }, stepTime);
    }

    // =============================================
    // TYPING ANIMATION (Hero Section)
    // =============================================
    const titles = [
        'Full Stack Developer',
        'React & Next.js Expert',
        'Go Enthusiast',
        'API Architect',
        'Open Source Contributor',
    ];
    let titleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 90;

    function typeLoop() {
        const currentTitle = titles[titleIndex];
        if (isDeleting) {
            charIndex--;
            typingSpeed = 40;
        } else {
            charIndex++;
            typingSpeed = 90;
        }
        typingTextEl.textContent = currentTitle.substring(0, charIndex);

        if (!isDeleting && charIndex === currentTitle.length) {
            // Pause at full word
            typingSpeed = 1800;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            titleIndex = (titleIndex + 1) % titles.length;
            typingSpeed = 400;
        }
        setTimeout(typeLoop, typingSpeed);
    }
    // Start typing after a short delay
    setTimeout(typeLoop, 600);

    // =============================================
    // TESTIMONIAL SLIDER
    // =============================================
    let currentTestimonial = 0;
    const totalTestimonials = testimonialDots.length;

    function goToTestimonial(index) {
        currentTestimonial = index;
        testimonialTrack.style.transform = `translateX(-${currentTestimonial * 100}%)`;
        testimonialDots.forEach((dot, i) => {
            dot.classList.toggle('active', i === currentTestimonial);
        });
    }

    testimonialDots.forEach(dot => {
        dot.addEventListener('click', () => {
            goToTestimonial(parseInt(dot.getAttribute('data-index')));
        });
    });

    // Auto-rotate testimonials every 5 seconds
    setInterval(() => {
        const next = (currentTestimonial + 1) % totalTestimonials;
        goToTestimonial(next);
    }, 5000);

    // =============================================
    // RIPPLE EFFECT ON BUTTONS
    // =============================================
    function initRippleEffects() {
        document.querySelectorAll('.ripple-btn').forEach(btn => {
            // Remove old listeners by cloning (simple approach)
            const clone = btn.cloneNode(true);
            btn.parentNode.replaceChild(clone, btn);
            clone.addEventListener('click', function (e) {
                const ripple = document.createElement('span');
                ripple.className = 'ripple';
                const rect = this.getBoundingClientRect();
                const size = Math.max(rect.width, rect.height);
                ripple.style.width = ripple.style.height = size + 'px';
                ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
                ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
                this.appendChild(ripple);
                ripple.addEventListener('animationend', () => ripple.remove());
            });
        });
    }
    initRippleEffects();

    // =============================================
    // CONTACT FORM VALIDATION
    // =============================================
    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();
        let isValid = true;

        const name = document.getElementById('name');
        const email = document.getElementById('email');
        const subject = document.getElementById('subject');
        const message = document.getElementById('message');

        // Clear errors
        document.querySelectorAll('.form-error-msg').forEach(el => el.textContent = '');
        document.querySelectorAll('.form-group input, .form-group textarea').forEach(el => el
            .classList.remove('error'));

        // Validate name
        if (!name.value.trim()) {
            document.getElementById('nameError').textContent = 'Name is required.';
            name.classList.add('error');
            isValid = false;
        } else if (name.value.trim().length < 2) {
            document.getElementById('nameError').textContent = 'Name must be at least 2 characters.';
            name.classList.add('error');
            isValid = false;
        }

        // Validate email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email.value.trim()) {
            document.getElementById('emailError').textContent = 'Email is required.';
            email.classList.add('error');
            isValid = false;
        } else if (!emailRegex.test(email.value.trim())) {
            document.getElementById('emailError').textContent = 'Please enter a valid email address.';
            email.classList.add('error');
            isValid = false;
        }

        // Validate subject
        if (!subject.value.trim()) {
            document.getElementById('subjectError').textContent = 'Subject is required.';
            subject.classList.add('error');
            isValid = false;
        }

        // Validate message
        if (!message.value.trim()) {
            document.getElementById('messageError').textContent = 'Message is required.';
            message.classList.add('error');
            isValid = false;
        } else if (message.value.trim().length < 10) {
            document.getElementById('messageError').textContent =
                'Message must be at least 10 characters.';
            message.classList.add('error');
            isValid = false;
        }

        if (isValid) {
            // Simulate successful submission
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalHTML = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fa-solid fa-check"></i> Message Sent!';
            submitBtn.style.background = 'linear-gradient(135deg, #059669, #10b981)';
            submitBtn.disabled = true;
            contactForm.reset();
            setTimeout(() => {
                submitBtn.innerHTML = originalHTML;
                submitBtn.style.background = '';
                submitBtn.disabled = false;
            }, 3000);
        }
    });

    // =============================================
    // SMOOTH SCROLLING FOR ALL ANCHOR LINKS
    // =============================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const targetEl = document.querySelector(targetId);
            if (targetEl) {
                e.preventDefault();
                const offset = navbar.offsetHeight + 10;
                const top = targetEl.getBoundingClientRect().top + window.scrollY - offset;
                window.scrollTo({ top, behavior: 'smooth' });
            }
        });
    });

    // =============================================
    // INITIALIZATION LOG
    // =============================================
    console.log('%c🚀 Developer Profile Ready %c| %cDark Theme %c| %cGlassmorphism %c| %cVanilla JS',
        'color:#a78bfa;font-weight:bold;',
        '',
        'color:#6366f1;',
        '',
        'color:#22d3ee;',
        '',
        'color:#fbbf24;');
    console.log('%cAll features active: typing animation, scroll reveal, counters, skill bars, testimonials, form validation, ripple effects, theme toggle.',
        'color:#b0b0c0;');
})();