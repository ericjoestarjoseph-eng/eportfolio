import { config } from './config.js';

// Wait for DOM to load
document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide Icons
  if (window.lucide) {
    window.lucide.createIcons();
  }

  // Populate dynamic content
  populateContent();

  // Setup header behavior
  initHeader();

  // Setup Theme Toggle
  initTheme();

  // Setup Interactive Canvas
  initCanvas();

  // Setup Custom Cursor
  initCursor();

  // Setup Mobile Navigation Drawer
  initMobileNav();

  // Setup Scroll-reveal trigger
  initScrollReveal();

  // Setup Projects filter
  initProjectFilters();

  // Setup Contact Form
  initContactForm();
});

/* ==========================================================================
   CONTENT DYNAMIC POPULATION
   ========================================================================== */

function populateContent() {
  const { personalInfo, stats, projects, skills, experience } = config;

  // Personal Info
  document.getElementById('hero-name').innerText = personalInfo.name;
  document.getElementById('hero-role').innerText = personalInfo.role;
  document.getElementById('hero-tagline').innerText = personalInfo.tagline;
  document.getElementById('about-bio').innerText = personalInfo.bio;
  document.getElementById('current-year').innerText = new Date().getFullYear();

  // Stats
  const statsContainer = document.getElementById('stats-container');
  statsContainer.innerHTML = stats.map(stat => `
    <div class="stat-card reveal">
      <div class="stat-number">${stat.number}</div>
      <div class="stat-label">${stat.label}</div>
    </div>
  `).join('');

  // Skills
  const skillsGrid = document.getElementById('skills-grid');
  skillsGrid.innerHTML = skills.map(cat => `
    <div class="skill-category-card reveal">
      <h3 class="category-title">${cat.category}</h3>
      <div class="skills-list">
        ${cat.items.map(skill => `
          <div class="skill-item">
            <div class="skill-info">
              <span class="skill-name">${skill.name}</span>
              <span class="skill-pct">${skill.percentage}%</span>
            </div>
            <div class="skill-bar-bg">
              <div class="skill-bar-fill" data-percentage="${skill.percentage}"></div>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `).join('');

  // Experience
  const timeline = document.getElementById('experience-timeline');
  timeline.innerHTML = experience.map(exp => `
    <div class="timeline-item reveal">
      <div class="timeline-dot"></div>
      <div class="timeline-content">
        <div class="timeline-header">
          <div>
            <h3 class="timeline-role">${exp.role}</h3>
            <span class="timeline-company">${exp.company}</span>
          </div>
          <span class="timeline-duration">${exp.duration}</span>
        </div>
        <ul class="timeline-bullets">
          ${exp.description.map(bullet => `<li>${bullet}</li>`).join('')}
        </ul>
      </div>
    </div>
  `).join('');

  // Contact Info
  const contactMethods = document.getElementById('contact-methods');
  contactMethods.innerHTML = `
    <div class="contact-method-item">
      <div class="contact-method-icon">
        <i data-lucide="mail"></i>
      </div>
      <div class="contact-method-info">
        <span class="contact-method-label">Email</span>
        <a href="mailto:${personalInfo.email}" class="contact-method-value hover-effect">${personalInfo.email}</a>
      </div>
    </div>
    <div class="contact-method-item">
      <div class="contact-method-icon">
        <i data-lucide="map-pin"></i>
      </div>
      <div class="contact-method-info">
        <span class="contact-method-label">Location</span>
        <span class="contact-method-value">${personalInfo.location}</span>
      </div>
    </div>
  `;

  // Social Links
  const socialLinks = document.getElementById('social-links');
  socialLinks.innerHTML = `
    <a href="${personalInfo.github}" target="_blank" rel="noopener noreferrer" class="social-btn" aria-label="GitHub">
      <i data-lucide="github"></i>
    </a>
    <a href="${personalInfo.linkedin}" target="_blank" rel="noopener noreferrer" class="social-btn" aria-label="LinkedIn">
      <i data-lucide="linkedin"></i>
    </a>
    <a href="${personalInfo.resume}" class="social-btn" aria-label="Resume">
      <i data-lucide="file-text"></i>
    </a>
  `;

  // Render Projects (Initial full render)
  renderProjects('all');
}

function renderProjects(filter = 'all') {
  const projectsGrid = document.getElementById('projects-grid');
  const filtered = filter === 'all' 
    ? config.projects 
    : config.projects.filter(p => p.category === filter);

  projectsGrid.innerHTML = filtered.map(p => `
    <div class="project-card reveal active">
      <div class="project-image-box ${p.imageClass || 'gradient-proj-1'}">
        <div class="project-image-overlay">
          <i data-lucide="${p.category === 'development' ? 'code-2' : 'palette'}" class="proj-icon"></i>
          <span class="proj-tech-indicator">${p.category}</span>
        </div>
      </div>
      <div class="project-content">
        <h3 class="project-title">${p.title}</h3>
        <p class="project-desc">${p.description}</p>
        <div class="project-tags">
          ${p.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
        </div>
        <div class="project-links">
          <a href="${p.githubLink}" target="_blank" rel="noopener noreferrer" class="project-link">
            <i data-lucide="github"></i> <span>Code</span>
          </a>
          <a href="${p.liveLink}" target="_blank" rel="noopener noreferrer" class="project-link">
            <i data-lucide="external-link"></i> <span>Live Demo</span>
          </a>
        </div>
      </div>
    </div>
  `).join('');

  // Re-run Lucide icons for new cards
  if (window.lucide) {
    window.lucide.createIcons();
  }
}

/* ==========================================================================
   HEADER ACTION & NAVIGATION
   ========================================================================== */

function initHeader() {
  const header = document.getElementById('main-header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });
}

/* ==========================================================================
   THEME SWITCHER
   ========================================================================== */

function initTheme() {
  const toggleBtn = document.getElementById('theme-toggle');
  const body = document.body;

  // Retrieve existing preferences
  const savedTheme = localStorage.getItem('theme') || 'dark';
  
  if (savedTheme === 'light') {
    body.classList.remove('dark-theme');
    body.classList.add('light-theme');
  } else {
    body.classList.remove('light-theme');
    body.classList.add('dark-theme');
  }

  toggleBtn.addEventListener('click', () => {
    if (body.classList.contains('dark-theme')) {
      body.classList.remove('dark-theme');
      body.classList.add('light-theme');
      localStorage.setItem('theme', 'light');
    } else {
      body.classList.remove('light-theme');
      body.classList.add('dark-theme');
      localStorage.setItem('theme', 'dark');
    }
  });
}

/* ==========================================================================
   MOBILE NAV MENU
   ========================================================================== */

function initMobileNav() {
  const toggleBtn = document.getElementById('mobile-menu-toggle');
  const drawer = document.getElementById('mobile-drawer');
  const menuIcon = toggleBtn.querySelector('.menu-icon');
  const closeIcon = toggleBtn.querySelector('.close-icon');
  const drawerLinks = document.querySelectorAll('.mobile-nav-link');

  function toggleDrawer() {
    const isOpen = drawer.classList.toggle('open');
    menuIcon.classList.toggle('hidden', isOpen);
    closeIcon.classList.toggle('hidden', !isOpen);
  }

  toggleBtn.addEventListener('click', toggleDrawer);

  drawerLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (drawer.classList.contains('open')) {
        toggleDrawer();
      }
    });
  });
}

/* ==========================================================================
   CUSTOM INTERACTIVE CURSOR
   ========================================================================== */

function initCursor() {
  const cursor = document.getElementById('custom-cursor');
  const follower = document.getElementById('custom-cursor-follower');
  
  let posX = 0, posY = 0;
  let mouseX = 0, mouseY = 0;

  // Track target mouse position
  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    // Direct link to core cursor
    cursor.style.left = `${mouseX}px`;
    cursor.style.top = `${mouseY}px`;
  });

  // Smooth trailing animation loop for follower
  function updateFollower() {
    posX += (mouseX - posX) * 0.12;
    posY += (mouseY - posY) * 0.12;

    follower.style.left = `${posX}px`;
    follower.style.top = `${posY}px`;

    requestAnimationFrame(updateFollower);
  }
  updateFollower();

  // Hover animations on key selectors
  const selectors = 'a, button, .project-card, .stat-card, .timeline-content, .filter-btn, .social-btn';
  
  // Set up delegation to cover dynamically rendered cards
  document.addEventListener('mouseover', (e) => {
    if (e.target.closest(selectors)) {
      document.body.classList.add('cursor-hover');
    }
  });

  document.addEventListener('mouseout', (e) => {
    if (!e.target.closest(selectors)) {
      document.body.classList.remove('cursor-hover');
    }
  });
}

/* ==========================================================================
   INTERACTIVE CANVAS BACKGROUND
   ========================================================================== */

function initCanvas() {
  const canvas = document.getElementById('bg-canvas');
  const ctx = canvas.getContext('2d');
  
  let particles = [];
  let particleCount = 60;
  let mouse = { x: null, y: null, radius: 150 };

  // Set sizing
  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    // Scale count depending on screen width
    if (window.innerWidth < 768) {
      particleCount = 30;
    } else {
      particleCount = 60;
    }
    
    initParticles();
  }

  // Handle pointer coordinate updates
  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  window.addEventListener('mouseleave', () => {
    mouse.x = null;
    mouse.y = null;
  });

  window.addEventListener('resize', resizeCanvas);

  class Particle {
    constructor() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.vx = (Math.random() - 0.5) * 0.5;
      this.vy = (Math.random() - 0.5) * 0.5;
      this.size = Math.random() * 2 + 1;
    }

    update() {
      // Boundaries detection
      if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
      if (this.y < 0 || this.y > canvas.height) this.vy *= -1;

      // Update positions
      this.x += this.vx;
      this.y += this.vy;

      // Interaction with mouse pointer
      if (mouse.x !== null && mouse.y !== null) {
        let dx = mouse.x - this.x;
        let dy = mouse.y - this.y;
        let distance = Math.hypot(dx, dy);

        if (distance < mouse.radius) {
          // Push particles slightly away from mouse
          let force = (mouse.radius - distance) / mouse.radius;
          this.x -= (dx / distance) * force * 1.5;
          this.y -= (dy / distance) * force * 1.5;
        }
      }
    }

    draw(color) {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();
    }
  }

  function initParticles() {
    particles = [];
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }
  }

  // Animation Loop
  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Retrieve colors from current document CSS variables
    const styles = getComputedStyle(document.documentElement);
    const particleColor = styles.getPropertyValue('--canvas-particle-color').trim() || 'rgba(0,242,254,0.15)';
    const lineColor = styles.getPropertyValue('--color-border').trim() || 'rgba(255,255,255,0.05)';

    for (let i = 0; i < particles.length; i++) {
      particles[i].update();
      particles[i].draw(particleColor);
    }

    // Connect close particles with lines
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        let dx = particles[i].x - particles[j].x;
        let dy = particles[i].y - particles[j].y;
        let distance = Math.hypot(dx, dy);

        if (distance < 120) {
          let alpha = (120 - distance) / 120 * 0.15;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = lineColor.replace(/[^,]+(?=\))/, alpha); // Dynamically scale alpha
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(animate);
  }

  resizeCanvas();
  animate();
}

/* ==========================================================================
   SCROLL REVEAL EFFECT
   ========================================================================== */

function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        
        // Trigger skill bars filling when skills category is revealed
        const fills = entry.target.querySelectorAll('.skill-bar-fill');
        fills.forEach(fill => {
          const pct = fill.getAttribute('data-percentage');
          fill.style.width = `${pct}%`;
        });
        
        observer.unobserve(entry.target); // Reveal once
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  reveals.forEach(el => revealObserver.observe(el));
}

/* ==========================================================================
   PROJECTS GRID FILTER
   ========================================================================== */

function initProjectFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      filterBtns.forEach(b => b.classList.remove('active'));
      e.target.classList.add('active');

      const filterValue = e.target.getAttribute('data-filter');
      
      // Animate transition grid
      const grid = document.getElementById('projects-grid');
      grid.style.opacity = 0;
      grid.style.transform = 'translateY(15px)';

      setTimeout(() => {
        renderProjects(filterValue);
        grid.style.opacity = 1;
        grid.style.transform = 'translateY(0)';
        
        // Re-observe revealed projects
        const reveals = grid.querySelectorAll('.reveal');
        const revealObserver = new IntersectionObserver((entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              entry.target.classList.add('active');
            }
          });
        });
        reveals.forEach(el => revealObserver.observe(el));
      }, 300);
    });
  });
}

/* ==========================================================================
   MOCK CONTACT FORM SUBMIT
   ========================================================================== */

function initContactForm() {
  const form = document.getElementById('portfolio-contact-form');
  const submitBtn = document.getElementById('form-submit-btn');
  const statusMsg = document.getElementById('form-status-msg');

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Visual button loading state
    const originalText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = `<span>Sending...</span> <i data-lucide="loader" class="animate-spin"></i>`;
    if (window.lucide) window.lucide.createIcons();

    // Mimic API delay
    setTimeout(() => {
      // Simulate success
      statusMsg.innerText = "Thank you! Your message has been received successfully.";
      statusMsg.className = "form-status success";
      
      // Reset inputs
      form.reset();
      
      // Reset button
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalText;
      if (window.lucide) window.lucide.createIcons();

      // Fade out status after some time
      setTimeout(() => {
        statusMsg.className = "form-status hidden";
      }, 5000);
    }, 1800);
  });
}
