/**
 * Futuristic Portfolio — Interactive Engine
 */

document.addEventListener('DOMContentLoaded', () => {
    // ==========================================================================
    // 1. Splash Preloader
    // ==========================================================================
    const preloader = document.getElementById('preloader');
    const hidePreloader = () => {
        if (preloader && !preloader.classList.contains('hidden')) {
            preloader.classList.add('hidden');
        }
    };

    window.addEventListener('load', () => {
        setTimeout(hidePreloader, 450);
    });
    // Fallback so preloader never hangs on slow assets
    setTimeout(hidePreloader, 2200);

    // ==========================================================================
    // 2. Dual Custom Neon Cursor & Hero Mouse Parallax
    // ==========================================================================
    const cursorOrb = document.querySelector('.cursor-orb');
    const cursorSpotlight = document.querySelector('.cursor-spotlight');
    const heroParallax = document.getElementById('hero-parallax');
    const floatingCards = document.querySelectorAll('.floating-card');

    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
        let mouseX = window.innerWidth / 2;
        let mouseY = window.innerHeight / 2;
        let spotX = mouseX;
        let spotY = mouseY;

        document.addEventListener('mousemove', (e) => {
            document.body.classList.add('cursor-active');
            mouseX = e.clientX;
            mouseY = e.clientY;

            if (cursorOrb) {
                cursorOrb.style.left = `${mouseX}px`;
                cursorOrb.style.top = `${mouseY}px`;
            }

            // Mouse parallax on Hero center & 4 floating corner cards
            const nx = mouseX / window.innerWidth - 0.5;
            const ny = mouseY / window.innerHeight - 0.5;

            if (heroParallax) {
                heroParallax.style.transform = `translate3d(${nx * -14}px, ${ny * -14}px, 0)`;
            }

            floatingCards.forEach((card) => {
                const speed = parseFloat(card.dataset.speed || '1.2');
                card.style.marginLeft = `${nx * 28 * speed}px`;
                card.style.marginTop = `${ny * 28 * speed}px`;
            });
        });

        const animateSpotlight = () => {
            spotX += (mouseX - spotX) * 0.12;
            spotY += (mouseY - spotY) * 0.12;
            if (cursorSpotlight) {
                cursorSpotlight.style.left = `${spotX}px`;
                cursorSpotlight.style.top = `${spotY}px`;
            }
            requestAnimationFrame(animateSpotlight);
        };
        animateSpotlight();

        const bindCursorHover = (root = document) => {
            root.querySelectorAll('a, button, .interactive-hover').forEach((el) => {
                el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
                el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
            });
        };
        bindCursorHover();
        window.__bindCursorHover = bindCursorHover;
    }

    // ==========================================================================
    // 3. Typewriter Effect
    // ==========================================================================
    const phrases = [
        'Aspiring Software Developer',
        'CSE Undergraduate',
        'AI & Frontend Enthusiast',
        'Creative Problem Solver'
    ];
    const typewriterEl = document.querySelector('.typewriter-text');
    let phraseIdx = 0;
    let charIdx = 0;
    let isDeleting = false;

    function runTypewriter() {
        if (!typewriterEl) return;
        const current = phrases[phraseIdx];
        if (isDeleting) {
            charIdx--;
        } else {
            charIdx++;
        }

        typewriterEl.textContent = current.slice(0, charIdx);

        let delay = isDeleting ? 45 : 85;
        if (!isDeleting && charIdx === current.length) {
            delay = 1900;
            isDeleting = true;
        } else if (isDeleting && charIdx === 0) {
            isDeleting = false;
            phraseIdx = (phraseIdx + 1) % phrases.length;
            delay = 400;
        }

        setTimeout(runTypewriter, delay);
    }
    setTimeout(runTypewriter, 600);

    // ==========================================================================
    // 4. Skills Segment Bars & Scroll Reveal Observer
    // ==========================================================================
    document.querySelectorAll('.segment-bars').forEach((container) => {
        const activeCount = parseInt(container.dataset.segments || '4', 10);
        for (let i = 0; i < 5; i++) {
            const seg = document.createElement('span');
            seg.className = `segment${i < activeCount ? ' active' : ''}`;
            container.appendChild(seg);
        }
    });

    const revealEls = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in-view');
                    // Animate progress bars inside skills when visible
                    entry.target.querySelectorAll('.progress-fill').forEach((bar) => {
                        bar.style.width = bar.dataset.width || '80%';
                    });
                }
            });
        },
        { threshold: 0.14 }
    );
    revealEls.forEach((el) => revealObserver.observe(el));

    // ==========================================================================
    // 5. Vanilla Tilt Initialization
    // ==========================================================================
    if (typeof VanillaTilt !== 'undefined') {
        VanillaTilt.init(document.querySelectorAll('.tilt-card'), {
            max: 10,
            speed: 400,
            glare: true,
            'max-glare': 0.15,
            scale: 1.02
        });
    }

    // ==========================================================================
    // 6. Dynamic GitHub Repository Sync (Preserving Featured Projects)
    // ==========================================================================
    const githubContainer = document.getElementById('github-projects-container');
    const githubUsername = 'ThotaSathwika';
    const excludedRepos = new Set([
        'Personal-Portfolio-Website',
        'space-facts',
        'AI-and-Plagiarism-Detection-Ethical-Usage',
        'AI-Assisted-VR-Training-and-Learning-Environment'
    ]);

    const gradientThemes = [
        'grad-purple-indigo',
        'grad-indigo-cyan',
        'grad-cyan-purple',
        'grad-purple-pink',
        'grad-indigo-pink',
        'grad-purple-cyan'
    ];

    function getRepoIcon(repo) {
        const name = repo.name.toLowerCase();
        if (name.includes('ai') || name.includes('ml') || name.includes('segmentation')) return 'fas fa-brain';
        if (name.includes('analytics') || name.includes('profit') || name.includes('market')) return 'fas fa-chart-line';
        if (name.includes('voyager') || name.includes('travel')) return 'fas fa-plane-departure';
        if (name.includes('spotify') || name.includes('music')) return 'fas fa-music';
        if (name.includes('habit') || name.includes('study')) return 'fas fa-bolt';
        if (name.includes('finance') || name.includes('fintracker')) return 'fas fa-wallet';
        if (repo.language === 'Python') return 'fab fa-python';
        if (repo.language === 'TypeScript' || repo.language === 'JavaScript') return 'fab fa-js';
        if (repo.language === 'HTML') return 'fas fa-globe';
        return 'fas fa-code';
    }

    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    async function fetchGitHubProjects() {
        if (!githubContainer) return;

        try {
            const response = await fetch(
                `https://api.github.com/users/${githubUsername}/repos?sort=updated&per_page=30`
            );
            if (!response.ok) throw new Error('GitHub API request failed');

            const repos = await response.json();
            githubContainer.innerHTML = '';

            // Prioritize repos with descriptions or live demos, excluding featured & portfolio repo
            const filtered = repos
                .filter((r) => !r.fork && !excludedRepos.has(r.name))
                .sort((a, b) => {
                    const scoreA = (a.homepage ? 2 : 0) + (a.description ? 1 : 0);
                    const scoreB = (b.homepage ? 2 : 0) + (b.description ? 1 : 0);
                    return scoreB - scoreA || new Date(b.updated_at) - new Date(a.updated_at);
                })
                .slice(0, 6);

            if (filtered.length === 0) {
                githubContainer.innerHTML = `
                    <p style="grid-column: 1 / -1; text-align: center; color: var(--text-muted);">
                        Explore all repositories on
                        <a href="https://github.com/${githubUsername}" target="_blank" rel="noopener noreferrer" class="inline-link">github.com/${githubUsername}</a>.
                    </p>`;
                return;
            }

            filtered.forEach((repo, idx) => {
                const theme = gradientThemes[idx % gradientThemes.length];
                const iconClass = getRepoIcon(repo);
                const title = repo.name.replace(/[-_]+/g, ' ');
                const desc = repo.description
                    ? repo.description
                    : 'Project repository built and maintained by Thota Sathwika.';
                const liveUrl = repo.homepage && repo.homepage.trim()
                    ? repo.homepage.trim()
                    : repo.has_pages
                        ? `https://${githubUsername.toLowerCase()}.github.io/${repo.name}/`
                        : '';

                const card = document.createElement('article');
                card.className = 'project-wrapper glass-strong interactive-hover tilt-card reveal in-view';
                card.setAttribute('data-tilt', '');

                card.innerHTML = `
                    <div class="project-inner">
                        <div class="project-overlay"></div>
                        <div class="project-banner ${theme}">
                            <div class="grid-bg banner-grid"></div>
                            <i class="${iconClass} banner-icon"></i>
                        </div>
                        <h3 class="project-title">${escapeHtml(title)}</h3>
                        <p class="project-desc">${escapeHtml(desc)}</p>
                        <div class="project-tech">
                            ${repo.language ? `<span class="tech-tag">${escapeHtml(repo.language)}</span>` : '<span class="tech-tag">Project</span>'}
                            ${liveUrl ? '<span class="tech-tag">Live App</span>' : ''}
                        </div>
                        <div class="project-footer-links">
                            <a href="${repo.html_url}" target="_blank" rel="noopener noreferrer" class="project-link">
                                <i class="fab fa-github"></i> View on GitHub <span>&rarr;</span>
                            </a>
                            ${liveUrl ? `
                                <a href="${escapeHtml(liveUrl)}" target="_blank" rel="noopener noreferrer" class="project-live-link">
                                    Live Demo <i class="fas fa-arrow-up-right-from-square"></i>
                                </a>` : ''}
                        </div>
                    </div>
                `;

                githubContainer.appendChild(card);
            });

            if (typeof VanillaTilt !== 'undefined') {
                VanillaTilt.init(githubContainer.querySelectorAll('.tilt-card'), {
                    max: 10,
                    speed: 400,
                    glare: true,
                    'max-glare': 0.15,
                    scale: 1.02
                });
            }
            if (window.__bindCursorHover) {
                window.__bindCursorHover(githubContainer);
            }
        } catch (err) {
            console.error('GitHub API error:', err);
            githubContainer.innerHTML = `
                <p style="grid-column: 1 / -1; text-align: center; color: var(--text-muted);">
                    Visit <a href="https://github.com/${githubUsername}" target="_blank" rel="noopener noreferrer" class="inline-link">github.com/${githubUsername}</a> to explore all repositories.
                </p>`;
        }
    }

    fetchGitHubProjects();

    // ==========================================================================
    // 7. Constellation Particle Canvas
    // ==========================================================================
    const canvas = document.getElementById('particle-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let particles = [];
        const pointer = { x: null, y: null, radius: 130 };

        const resizeCanvas = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        resizeCanvas();

        window.addEventListener('mousemove', (e) => {
            pointer.x = e.clientX;
            pointer.y = e.clientY;
        });

        window.addEventListener('resize', () => {
            resizeCanvas();
            initParticles();
        });

        class Particle {
            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.vx = (Math.random() - 0.5) * 0.45;
                this.vy = (Math.random() - 0.5) * 0.45 - 0.15;
                this.size = Math.random() * 1.8 + 0.8;
                this.color = Math.random() > 0.45
                    ? 'rgba(168, 85, 247, 0.55)'
                    : 'rgba(34, 211, 238, 0.5)';
            }

            update() {
                if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
                if (this.y < 0 || this.y > canvas.height) this.vy *= -1;

                if (pointer.x !== null && pointer.y !== null) {
                    const dx = this.x - pointer.x;
                    const dy = this.y - pointer.y;
                    const dist = Math.hypot(dx, dy);
                    if (dist < pointer.radius && dist > 0) {
                        const force = (pointer.radius - dist) / pointer.radius;
                        this.x += (dx / dist) * force * 2.2;
                        this.y += (dy / dist) * force * 2.2;
                    }
                }

                this.x += this.vx;
                this.y += this.vy;

                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fillStyle = this.color;
                ctx.fill();
            }
        }

        function initParticles() {
            particles = [];
            const count = Math.min(85, Math.floor((canvas.width * canvas.height) / 16000));
            for (let i = 0; i < count; i++) {
                particles.push(new Particle());
            }
        }

        function animateCanvas() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            for (let i = 0; i < particles.length; i++) {
                particles[i].update();
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const dist = Math.hypot(dx, dy);
                    if (dist < 130) {
                        const alpha = (1 - dist / 130) * 0.18;
                        ctx.strokeStyle = `rgba(168, 85, 247, ${alpha})`;
                        ctx.lineWidth = 1;
                        ctx.beginPath();
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.stroke();
                    }
                }
            }
            requestAnimationFrame(animateCanvas);
        }

        initParticles();
        animateCanvas();
    }

    // ==========================================================================
    // 8. Active Navbar Highlighting & Mobile Drawer
    // ==========================================================================
    const sections = document.querySelectorAll('main section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const navLinksContainer = document.getElementById('nav-links');

    const updateActiveNav = () => {
        let activeId = 'home';
        const scrollPos = window.scrollY + window.innerHeight * 0.35;

        sections.forEach((sec) => {
            if (scrollPos >= sec.offsetTop) {
                activeId = sec.getAttribute('id');
            }
        });

        navLinks.forEach((link) => {
            link.classList.toggle('active', link.dataset.section === activeId);
        });
    };

    window.addEventListener('scroll', updateActiveNav, { passive: true });
    updateActiveNav();

    if (mobileMenuBtn && navLinksContainer) {
        mobileMenuBtn.addEventListener('click', () => {
            const isOpen = navLinksContainer.classList.toggle('open');
            mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
        });

        navLinks.forEach((link) => {
            link.addEventListener('click', () => {
                navLinksContainer.classList.remove('open');
                mobileMenuBtn.setAttribute('aria-expanded', 'false');
            });
        });
    }
});
