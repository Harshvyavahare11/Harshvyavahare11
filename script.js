document.addEventListener('DOMContentLoaded', () => {
  // 0. Page Loader & Typing Animation (50ms character delay)
  const pageLoader = document.getElementById('page-loader');
  const typingTextEl = document.getElementById('typing-text');
  
  if (typingTextEl) {
    const textToType = "I BUILD\nINTELLIGENT SYSTEMS\nTHAT GO BEYOND BOUNDARIES.....";
    let charIndex = 0;
    const typingSpeed = 50; // 50ms per character

    function typeChar() {
      if (charIndex < textToType.length) {
        typingTextEl.textContent += textToType.charAt(charIndex);
        charIndex++;
        setTimeout(typeChar, typingSpeed);
      }
    }
    
    setTimeout(typeChar, 150);
  }

  if (pageLoader) {
    setTimeout(() => {
      pageLoader.classList.add('loader-hidden');
      setTimeout(() => {
        pageLoader.style.display = 'none';
      }, 700);
    }, 4500);
  }

  // 0.1 Hero Animated Text Initialization ("Harsh Vyavahare")
  const heroHeading = document.getElementById('hero-animated-text');
  if (heroHeading) {
    const fullText = heroHeading.textContent.trim();
    heroHeading.innerHTML = '';

    const textSpan = document.createElement('span');
    textSpan.style.display = 'inline-flex';

    const baseDelay = pageLoader ? 4.3 : 0.2;

    fullText.split('').forEach((char, idx) => {
      const span = document.createElement('span');
      span.className = 'animated-text-char';
      span.style.animationDelay = `${baseDelay + (idx * 0.04)}s`;
      span.textContent = char === ' ' ? '\u00A0' : char;
      textSpan.appendChild(span);
    });

    const underline = document.createElement('span');
    underline.className = 'animated-text-underline';
    underline.style.animationDelay = `${baseDelay + (fullText.length * 0.04) + 0.15}s`;

    heroHeading.appendChild(textSpan);
    heroHeading.appendChild(underline);
  }

  // Project Database
  const projectDatabase = [
    {
      id: 'ai-medical-vision',
      title: 'AI Medical Image Classifier',
      category: 'aiml',
      categoryName: 'AI / ML',
      image: 'project1-thumbnail.jpg',
      tags: ['Python', 'TensorFlow', 'OpenCV', 'Computer Vision'],
      description: 'A deep learning computer vision model designed to assist healthcare professionals by detecting structural anomalies in medical radiographs with high accuracy.',
      features: [
        'Convolutional Neural Network architecture with transfer learning',
        'Automated image preprocessing and noise reduction pipeline',
        'High accuracy validation score on benchmark radiograph datasets',
        'Interactive dashboard preview'
      ],
      repoLink: 'https://github.com/Harshvyavahare11',
      demoLink: '#'
    },
    {
      id: 'fullstack-student-portal',
      title: 'Academic & Portfolio Portal',
      category: 'web',
      categoryName: 'Web Dev',
      image: 'project2-thumbnail.jpg',
      tags: ['HTML5', 'CSS3', 'JavaScript', 'Form Validation'],
      description: 'A modern, responsive portfolio and academic tracking web system built with semantic HTML5, custom CSS variables, spider radar skill visualizer, and lightbox modal windows.',
      features: [
        'Clean light theme design system with responsive flex/grid layouts',
        'Dynamic SVG Heptagon skill radar chart',
        'Client-side form validation with accessible error messaging',
        'Accessible modal dialogs with keyboard navigation'
      ],
      repoLink: 'https://github.com/Harshvyavahare11',
      demoLink: '#'
    },
    {
      id: 'data-science-analytics',
      title: 'Exploratory Data Analytics Pipeline',
      category: 'datascience',
      categoryName: 'Data Science',
      image: 'project3-thumbnail.jpg',
      tags: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Scikit-Learn'],
      description: 'An end-to-end data analytics workflow analyzing complex multivariate datasets to extract trend indicators, customer demographics, and predictive correlations.',
      features: [
        'Comprehensive exploratory data analysis (EDA) with data cleaning routines',
        'Statistical correlation matrix and distribution visualizations',
        'Feature engineering and normalization scaling',
        'Predictive regression modeling with cross-validation'
      ],
      repoLink: 'https://github.com/Harshvyavahare11',
      demoLink: '#'
    },
    {
      id: 'smart-attendance-system',
      title: 'Facial Recognition Attendance System',
      category: 'aiml',
      categoryName: 'AI / ML',
      image: 'project4-thumbnail.jpg',
      tags: ['Python', 'OpenCV', 'Face Recognition', 'SQLite'],
      description: 'Automated student attendance logger using webcam feed, facial feature extraction, real-time bounding box matching, and local SQLite database logging.',
      features: [
        'Real-time face detection and encoding matching',
        'Anti-spoofing timestamp logging system',
        'Automated attendance report generation (CSV/Excel)',
        'Clean desktop GUI interface built with Python'
      ],
      repoLink: 'https://github.com/Harshvyavahare11',
      demoLink: '#'
    }
  ];

  // DOM Elements
  const header = document.getElementById('header');
  const navLinksList = document.getElementById('nav-links');
  const menuToggle = document.getElementById('menu-toggle');
  const backToTopBtn = document.getElementById('back-to-top');
  const navLinks = document.querySelectorAll('.nav-link, .footer-nav-link');
  const sections = document.querySelectorAll('section[id]');
  const projectsGrid = document.getElementById('projects-grid');
  const filterBtns = document.querySelectorAll('.project-filter-btn');

  // Modal Elements
  const modal = document.getElementById('project-modal');
  const modalOverlay = document.getElementById('modal-overlay');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalTitle = document.getElementById('modal-project-title');
  const modalImage = document.getElementById('modal-project-image');
  const modalTags = document.getElementById('modal-project-tags');
  const modalDesc = document.getElementById('modal-project-desc');
  const modalFeatures = document.getElementById('modal-project-features');
  const modalRepoLink = document.getElementById('modal-link-repo');
  const modalDemoLink = document.getElementById('modal-link-demo');

  // Form Elements
  const contactForm = document.getElementById('contact-form');
  const formStatusAlert = document.getElementById('form-status-alert');

  // 1. Header scroll effect & back to top visibility
  const handleScroll = () => {
    const scrollY = window.scrollY;
    if (header) {
      header.classList.toggle('header-scrolled', scrollY > 40);
    }
    if (backToTopBtn) {
      backToTopBtn.classList.toggle('show', scrollY > 400);
    }
  };

  window.addEventListener('scroll', handleScroll);
  handleScroll();

  // 2. Mobile drawer navigation toggle
  if (menuToggle && navLinksList) {
    menuToggle.addEventListener('click', () => {
      const isOpen = navLinksList.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });
  }

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (navLinksList) navLinksList.classList.remove('open');
      if (menuToggle) menuToggle.setAttribute('aria-expanded', 'false');
    });
  });

  // 3. Smooth back to top
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // 4. ScrollSpy Observer
  const observerOptions = { rootMargin: '-20% 0px -60% 0px', threshold: 0 };
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const activeId = entry.target.getAttribute('id');
        document.querySelectorAll('.nav-link').forEach(link => {
          const href = link.getAttribute('href');
          link.classList.toggle('active', href === `#${activeId}`);
        });
      }
    });
  }, observerOptions);

  sections.forEach(section => observer.observe(section));

  // 5. Render Projects
  function renderProjects(filter = 'all') {
    if (!projectsGrid) return;
    projectsGrid.innerHTML = '';

    const filtered = filter === 'all' 
      ? projectDatabase 
      : projectDatabase.filter(p => p.category === filter);

    if (filtered.length === 0) {
      projectsGrid.innerHTML = `
        <div class="projects-empty-state" style="grid-column: 1 / -1;">
          <h3>No projects found</h3>
          <p>Check back soon for new project additions in this category.</p>
        </div>
      `;
      return;
    }

    filtered.forEach(project => {
      const card = document.createElement('article');
      card.className = 'project-card';
      card.innerHTML = `
        <div class="project-card-image">
          <img src="${project.image}" alt="${project.title}" onerror="this.src='data:image/svg+xml;utf8,<svg xmlns=\\'http://www.w3.org/2000/svg\\' width=\\'400\\' height=\\'225\\' viewBox=\\'0 0 400 225\\'><rect width=\\'100%\\' height=\\'100%\\' fill=\\'%23E2E8F0\\'/><text x=\\'50%\\' y=\\'50%\\' font-family=\\'sans-serif\\' font-size=\\'16\\' fill=\\'%2364748B\\' text-anchor=\\'middle\\' dominant-baseline=\\'middle\\'>${encodeURIComponent(project.title)}</text></svg>'">
        </div>
        <div class="project-card-body">
          <div class="project-tags">
            ${project.tags.map(t => `<span class="project-tag">${t}</span>`).join('')}
          </div>
          <h3 class="project-card-title">${project.title}</h3>
          <p class="project-card-desc">${project.description}</p>
          <div class="project-card-footer">
            <button class="btn btn-secondary btn-sm view-project-btn" data-id="${project.id}">
              View Details &rarr;
            </button>
            <a href="${project.repoLink}" target="_blank" rel="noopener" class="cert-link" style="margin-top:0;">
              GitHub &rarr;
            </a>
          </div>
        </div>
      `;
      projectsGrid.appendChild(card);
    });

    // Attach Click Handlers for Modal
    document.querySelectorAll('.view-project-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const pId = e.currentTarget.getAttribute('data-id');
        const proj = projectDatabase.find(p => p.id === pId);
        if (proj) openModal(proj);
      });
    });
  }

  renderProjects('all');

  // Filter Buttons Handler
  filterBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      filterBtns.forEach(b => b.classList.remove('active'));
      e.currentTarget.classList.add('active');
      const filterValue = e.currentTarget.getAttribute('data-filter');
      renderProjects(filterValue);
    });
  });

  // 6. Modal Handlers
  function openModal(project) {
    if (!modal) return;
    modalTitle.textContent = project.title;
    modalImage.src = project.image;
    modalImage.alt = project.title;
    modalImage.onerror = function() {
      this.src = `data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='600' height='337' viewBox='0 0 600 337'><rect width='100%' height='100%' fill='%23E2E8F0'/><text x='50%' y='50%' font-family='sans-serif' font-size='20' fill='%2364748B' text-anchor='middle' dominant-baseline='middle'>${encodeURIComponent(project.title)} Preview</text></svg>`;
    };
    modalTags.innerHTML = project.tags.map(t => `<span class="project-tag">${t}</span>`).join('');
    modalDesc.textContent = project.description;
    modalFeatures.innerHTML = project.features.map(f => `
      <li>
        <svg class="icon" viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
          <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
        </svg>
        <span>${f}</span>
      </li>
    `).join('');

    modalRepoLink.href = project.repoLink;
    modalDemoLink.href = project.demoLink;

    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove('show');
    document.body.style.overflow = '';
  }

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);
  if (modalOverlay) modalOverlay.addEventListener('click', closeModal);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && modal.classList.contains('show')) {
      closeModal();
    }
  });

  // 7. Form Validation & Submission
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const nameInput = document.getElementById('form-name');
      const emailInput = document.getElementById('form-email');
      const subjectInput = document.getElementById('form-subject');
      const messageInput = document.getElementById('form-message');

      let isValid = true;

      // Validate Name
      if (!nameInput.value.trim()) {
        showFieldError(nameInput, true);
        isValid = false;
      } else {
        showFieldError(nameInput, false);
      }

      // Validate Email
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailInput.value.trim() || !emailRegex.test(emailInput.value.trim())) {
        showFieldError(emailInput, true);
        isValid = false;
      } else {
        showFieldError(emailInput, false);
      }

      // Validate Subject
      if (!subjectInput.value.trim()) {
        showFieldError(subjectInput, true);
        isValid = false;
      } else {
        showFieldError(subjectInput, false);
      }

      // Validate Message
      if (!messageInput.value.trim()) {
        showFieldError(messageInput, true);
        isValid = false;
      } else {
        showFieldError(messageInput, false);
      }

      if (!isValid) {
        if (formStatusAlert) {
          formStatusAlert.className = 'form-status error';
          formStatusAlert.textContent = 'Please fix the highlighted fields before submitting.';
        }
        return;
      }

      // Success state
      if (formStatusAlert) {
        formStatusAlert.className = 'form-status success';
        formStatusAlert.textContent = `Thank you, ${nameInput.value.trim()}! Your message has been received. I will get back to you shortly.`;
      }

      contactForm.reset();
      setTimeout(() => {
        if (formStatusAlert) {
          formStatusAlert.style.display = 'none';
          formStatusAlert.className = 'form-status';
        }
      }, 5000);
    });
  }

  function showFieldError(inputEl, hasError) {
    const parent = inputEl.closest('.form-group');
    if (parent) {
      if (hasError) {
        parent.classList.add('has-error');
      } else {
        parent.classList.remove('has-error');
      }
    }
  }

  // 8. Pixel Reveal Component for Profile Image
  class PixelReveal {
    constructor(canvasId, imgId, options = {}) {
      this.canvas = document.getElementById(canvasId);
      this.img = document.getElementById(imgId);
      if (!this.canvas || !this.img) return;

      this.ctx = this.canvas.getContext('2d');
      this.cols = options.cols || 16;
      this.rows = options.rows || 16;
      this.duration = options.duration || 1000;
      this.stagger = options.stagger || 35;
      this.colors = options.colors || ['#2563EB', '#3B82F6', '#60A5FA', '#0F172A', '#0D9488', '#E2E8F0', '#94A3B8'];
      this.isAnimating = false;
      this.hoverCount = 0;
      this.maxHovers = options.maxHovers || 1;

      this.init();
    }

    init() {
      this.resize();
      window.addEventListener('resize', () => this.resize());
      
      // Auto trigger when main loader screen closes
      setTimeout(() => {
        this.play();
      }, 4600);

      // Re-trigger on hover once, then turn off completely
      if (this.canvas.parentElement) {
        const handleMouseEnter = () => {
          if (!this.isAnimating && this.hoverCount < this.maxHovers) {
            this.hoverCount++;
            this.play();
            this.canvas.parentElement.removeEventListener('mouseenter', handleMouseEnter);
          }
        };
        this.canvas.parentElement.addEventListener('mouseenter', handleMouseEnter);
      }
    }

    resize() {
      if (!this.img) return;
      const rect = this.img.getBoundingClientRect();
      this.width = rect.width || 320;
      this.height = rect.height || 320;
      this.canvas.width = this.width;
      this.canvas.height = this.height;
    }

    play() {
      this.resize();
      if (this.width === 0 || this.height === 0) return;

      this.isAnimating = true;
      const startTime = performance.now();
      const cellWidth = Math.ceil(this.width / this.cols);
      const cellHeight = Math.ceil(this.height / this.rows);

      const pixels = [];
      for (let r = 0; r < this.rows; r++) {
        for (let c = 0; c < this.cols; c++) {
          const distance = r + c;
          const delay = distance * this.stagger;
          const color = this.colors[(r * 7 + c * 13) % this.colors.length];
          
          pixels.push({
            x: c * cellWidth,
            y: r * cellHeight,
            w: cellWidth + 0.5,
            h: cellHeight + 0.5,
            delay: delay,
            color: color
          });
        }
      }

      const maxDelay = (this.rows + this.cols) * this.stagger;
      const totalDuration = maxDelay + this.duration;

      const animate = (now) => {
        const elapsed = now - startTime;
        this.ctx.clearRect(0, 0, this.width, this.height);

        let activeCount = 0;

        pixels.forEach(p => {
          if (elapsed >= p.delay) {
            const progress = Math.min((elapsed - p.delay) / this.duration, 1);
            if (progress < 1) {
              activeCount++;
              const easeProgress = 1 - Math.pow(1 - progress, 3);
              const scale = 1 - easeProgress;
              const alpha = 1 - easeProgress;

              this.ctx.save();
              this.ctx.globalAlpha = alpha;
              this.ctx.fillStyle = p.color;
              
              const centerX = p.x + p.w / 2;
              const centerY = p.y + p.h / 2;
              const drawW = p.w * scale;
              const drawH = p.h * scale;

              this.ctx.fillRect(
                centerX - drawW / 2,
                centerY - drawH / 2,
                drawW,
                drawH
              );
              this.ctx.restore();
            }
          } else {
            activeCount++;
            this.ctx.save();
            this.ctx.fillStyle = p.color;
            this.ctx.fillRect(p.x, p.y, p.w, p.h);
            this.ctx.restore();
          }
        });

        if (elapsed < totalDuration && activeCount > 0) {
          requestAnimationFrame(animate);
        } else {
          this.ctx.clearRect(0, 0, this.width, this.height);
          this.isAnimating = false;
        }
      };

      requestAnimationFrame(animate);
    }
  }

  // Initialize Pixel Reveal on Profile Image
  new PixelReveal('pixel-reveal-canvas', 'profile-img');

  // 9. ClickSpark Component (ReactBits Style Spark Effect)
  class ClickSpark {
    constructor(canvasId, options = {}) {
      this.canvas = document.getElementById(canvasId);
      if (!this.canvas) return;
      
      this.ctx = this.canvas.getContext('2d');
      this.sparkColor = options.sparkColor || '#2563EB';
      this.sparkSize = options.sparkSize || 10;
      this.sparkRadius = options.sparkRadius || 13;
      this.sparkCount = options.sparkCount || 10;
      this.duration = options.duration || 400;
      this.extraScale = options.extraScale || 2;
      
      this.sparks = [];
      this.isAnimating = false;

      this.init();
    }

    init() {
      this.resize();
      window.addEventListener('resize', () => this.resize());
      
      window.addEventListener('pointerdown', (e) => {
        this.addSparkBurst(e.clientX, e.clientY);
      });
    }

    resize() {
      this.canvas.width = window.innerWidth;
      this.canvas.height = window.innerHeight;
    }

    addSparkBurst(x, y) {
      const now = performance.now();
      const angleStep = (Math.PI * 2) / this.sparkCount;
      const burstSparks = [];

      for (let i = 0; i < this.sparkCount; i++) {
        const angle = i * angleStep + (Math.random() * 0.2 - 0.1);
        burstSparks.push({
          x: x,
          y: y,
          angle: angle,
          startTime: now,
          color: i % 2 === 0 ? this.sparkColor : '#38BDF8'
        });
      }

      this.sparks.push(...burstSparks);

      if (!this.isAnimating) {
        this.isAnimating = true;
        requestAnimationFrame((t) => this.animate(t));
      }
    }

    animate(now) {
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

      this.sparks = this.sparks.filter(spark => (now - spark.startTime) < this.duration);

      this.sparks.forEach(spark => {
        const elapsed = now - spark.startTime;
        const progress = Math.min(elapsed / this.duration, 1);
        
        const easeOut = 1 - Math.pow(1 - progress, 2);
        
        const startDist = this.sparkRadius * easeOut;
        const currentSparkLength = this.sparkSize * (1 + (this.extraScale - 1) * easeOut) * (1 - progress);
        const alpha = 1 - progress;

        const x1 = spark.x + Math.cos(spark.angle) * startDist;
        const y1 = spark.y + Math.sin(spark.angle) * startDist;
        const x2 = spark.x + Math.cos(spark.angle) * (startDist + currentSparkLength);
        const y2 = spark.y + Math.sin(spark.angle) * (startDist + currentSparkLength);

        this.ctx.save();
        this.ctx.globalAlpha = alpha;
        this.ctx.strokeStyle = spark.color;
        this.ctx.lineWidth = 2.5;
        this.ctx.lineCap = 'round';
        this.ctx.beginPath();
        this.ctx.moveTo(x1, y1);
        this.ctx.lineTo(x2, y2);
        this.ctx.stroke();
        this.ctx.restore();
      });

      if (this.sparks.length > 0) {
        requestAnimationFrame((t) => this.animate(t));
      } else {
        this.isAnimating = false;
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
      }
    }
  }

  // Initialize Global Click Spark
  new ClickSpark('click-spark-canvas', {
    sparkColor: '#2563EB',
    sparkSize: 10,
    sparkRadius: 13,
    sparkCount: 10,
    duration: 400,
    easing: 'ease-out',
    extraScale: 2
  });
});
