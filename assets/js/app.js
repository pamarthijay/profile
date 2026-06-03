/**
 * ── MOLECULAR BIOLOGY PhD PROFILE ENGINE ──
 * File: app.js
 * Author: Pair Programmed with Antigravity
 * Functions: Scroll morphing, dynamic count-up statistics, publication filter system, dynamic abstract modal dialog
 */

document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initBackgroundParticles();
  initHeaderScroll();
  initScrollReveal();
  initStatsCounter();
  initPublicationsFilter();
  initProjectsFilter();
  initAbstractModal();
  initSmoothScroll();
  initContactForm();
});

/**
 * 1. Navigation Header Morphing on Scroll
 */
function initHeaderScroll() {
  const header = document.querySelector('header');
  if (!header) return;

  const handleScroll = () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll);
  // Run once initially in case page is refreshed halfway down
  handleScroll();
}

/**
 * 2. Intersection Observer Scroll Reveal Engine
 */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal-up, .reveal-fade');
  if (revealElements.length === 0) return;

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        // Unobserve once animated to keep performance lightweight
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px' // Trigger slightly before element enters viewport
  });

  revealElements.forEach(el => revealObserver.observe(el));
}

/**
 * 3. Dynamic Statistics Count-Up Engine
 */
function initStatsCounter() {
  const statSection = document.querySelector('.stats-section');
  const statNumbers = document.querySelectorAll('.stat-val');
  if (!statSection || statNumbers.length === 0) return;

  let animated = false;

  const animateStats = () => {
    statNumbers.forEach(stat => {
      const targetStr = stat.getAttribute('data-target');
      if (!targetStr) return;

      // Extract only numeric value if present (e.g. "3" from "3+", or "10" from "10+")
      const targetNum = parseInt(targetStr.replace(/[^0-9]/g, ''), 10);
      const isPercentage = targetStr.includes('%');
      const suffix = targetStr.replace(/[0-9]/g, ''); // Extract "+" or "%"

      // Special check if stat value is not a simple counter (e.g., "PCR" or "PhD")
      if (isNaN(targetNum)) {
        stat.textContent = targetStr;
        return;
      }

      let count = 0;
      const duration = 1500; // Total duration in ms
      const frameRate = 1000 / 60; // 60 FPS
      const totalFrames = Math.round(duration / frameRate);
      const increment = targetNum / totalFrames;

      const counterInterval = setInterval(() => {
        count += increment;
        if (count >= targetNum) {
          stat.innerHTML = `${targetNum}<span>${suffix}</span>`;
          clearInterval(counterInterval);
        } else {
          stat.innerHTML = `${Math.floor(count)}<span>${suffix}</span>`;
        }
      }, frameRate);
    });
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !animated) {
        animateStats();
        animated = true;
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  observer.observe(statSection);
}

/**
 * 4. Filterable Publications Grid
 */
function initPublicationsFilter() {
  const filterButtons = document.querySelectorAll('.filter-btn');
  const pubCards = document.querySelectorAll('.pub-card');
  if (filterButtons.length === 0 || pubCards.length === 0) return;

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      // Toggle Active States
      filterButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');

      const filterValue = button.getAttribute('data-filter');

      // Filter Logic with elegant fade transition
      pubCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');

        if (filterValue === 'all' || cardCategory === filterValue) {
          // Fade In
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0) scale(1)';
          }, 50);
        } else {
          // Fade Out
          card.style.opacity = '0';
          card.style.transform = 'translateY(10px) scale(0.98)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 350); // Matches CSS transition time
        }
      });
    });
  });
}

/**
 * 4b. Filterable Projects Grid
 */
function initProjectsFilter() {
  const filterButtons = document.querySelectorAll('.proj-filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  if (filterButtons.length === 0 || projectCards.length === 0) return;

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      // Toggle Active States
      filterButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');

      const filterValue = button.getAttribute('data-filter');

      // Filter Logic with elegant fade transition
      projectCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');

        if (filterValue === 'all' || cardCategory === filterValue) {
          // Fade In
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0) scale(1)';
          }, 50);
        } else {
          // Fade Out
          card.style.opacity = '0';
          card.style.transform = 'translateY(10px) scale(0.98)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 350); // Matches CSS transition time
        }
      });
    });
  });
}

/**
 * 5. Dynamic Academic Dialog (Abstract Overlay Modal)
 */
function initAbstractModal() {
  const modal = document.querySelector('dialog.abstract-modal');
  const openButtons = document.querySelectorAll('.btn-view-abstract');
  const closeModalBtn = document.querySelector('.btn-close-modal');

  if (!modal || openButtons.length === 0) return;

  // Click View Abstract
  openButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const card = e.target.closest('.pub-card');
      if (!card) return;

      // Extract research metadata
      const title = card.getAttribute('data-title') || '';
      const authors = card.getAttribute('data-authors') || '';
      const journal = card.getAttribute('data-journal') || '';
      const type = card.getAttribute('data-type') || '';
      const doi = card.getAttribute('data-doi') || '#';
      const citations = card.getAttribute('data-citations') || 'N/A';
      const abstractHTML = card.querySelector('.pub-abstract-source')?.innerHTML || 'Abstract details are not available for this article.';

      // Populate Modal Fields
      modal.querySelector('.modal-title').textContent = title;
      modal.querySelector('.modal-type').textContent = type;
      modal.querySelector('.modal-authors-list').innerHTML = authors;
      modal.querySelector('.modal-journal-name').textContent = journal;
      modal.querySelector('.modal-citations-num').textContent = citations;
      modal.querySelector('.modal-abstract-text').innerHTML = abstractHTML;
      
      const doiLink = modal.querySelector('.btn-modal-doi');
      if (doiLink) {
        doiLink.setAttribute('href', doi);
        if (doi === '#') {
          doiLink.style.display = 'none';
        } else {
          doiLink.style.display = 'inline-flex';
        }
      }

      // Open Modal via Native HTML5 API
      modal.showModal();
      document.body.style.overflow = 'hidden'; // Lock background scrolling
    });
  });

  // Close Modal triggers
  const closeModal = () => {
    modal.close();
    document.body.style.overflow = ''; // Restore scroll
  };

  if (closeModalBtn) {
    closeModalBtn.addEventListener('click', closeModal);
  }

  // Click outside modal content boundary closes it
  modal.addEventListener('click', (e) => {
    const dialogDimensions = modal.getBoundingClientRect();
    if (
      e.clientX < dialogDimensions.left ||
      e.clientX > dialogDimensions.right ||
      e.clientY < dialogDimensions.top ||
      e.clientY > dialogDimensions.bottom
    ) {
      closeModal();
    }
  });

  // Handle ESC key (Native dialog emits close event on ESC)
  modal.addEventListener('close', () => {
    document.body.style.overflow = '';
  });
}

/**
 * 6. Smooth anchor scrolling for header links
 */
function initSmoothScroll() {
  const links = document.querySelectorAll('a[href^="#"]');
  
  links.forEach(link => {
    link.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if (!targetElement) return;
      
      e.preventDefault();
      
      const headerOffset = 80; // Offset for sticky nav bar
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    });
  });
}

/**
 * 7. Interactive visual theme toggler (Dark & Light Mode)
 */
function initThemeToggle() {
  const toggleBtn = document.getElementById('theme-toggle');
  if (!toggleBtn) return;

  // Check LocalStorage or default to 'dark'
  const savedTheme = localStorage.getItem('theme') || 'dark';
  
  // Set initial state
  document.documentElement.setAttribute('data-theme', savedTheme);

  toggleBtn.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
  });
}

/**
 * 8. Dynamic Molecular Background Particle Canvas Animation
 */
function initBackgroundParticles() {
  const canvas = document.createElement('canvas');
  canvas.id = 'bg-canvas';
  document.body.prepend(canvas);

  const ctx = canvas.getContext('2d');
  let animationFrameId;
  let particles = [];
  
  const resizeCanvas = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  };
  
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  // Particle theme colors
  const getParticleColor = () => {
    const theme = document.documentElement.getAttribute('data-theme') || 'dark';
    return theme === 'light' ? 'rgba(5, 150, 105, 0.08)' : 'rgba(52, 211, 153, 0.06)';
  };
  
  const getLineColor = () => {
    const theme = document.documentElement.getAttribute('data-theme') || 'dark';
    return theme === 'light' ? 'rgba(5, 150, 105, 0.02)' : 'rgba(52, 211, 153, 0.015)';
  };

  class Particle {
    constructor() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.vx = (Math.random() - 0.5) * 0.25; // Extremely slow, subtle floating
      this.vy = (Math.random() - 0.5) * 0.25;
      this.radius = Math.random() * 5 + 1.5; // Molecular / bubble size
    }
    
    update() {
      this.x += this.vx;
      this.y += this.vy;
      
      // Screen bounds looping
      if (this.x < 0) this.x = canvas.width;
      if (this.x > canvas.width) this.x = 0;
      if (this.y < 0) this.y = canvas.height;
      if (this.y > canvas.height) this.y = 0;
    }
    
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = getParticleColor();
      ctx.fill();
    }
  }

  const initParticles = () => {
    particles = [];
    // Adaptive counts based on density
    const count = Math.min(50, Math.floor((canvas.width * canvas.height) / 32000));
    for (let i = 0; i < count; i++) {
      particles.push(new Particle());
    }
  };

  initParticles();
  
  // Re-initialize only on major resize to avoid animation flickering
  let resizeTimeout;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
      resizeCanvas();
      initParticles();
    }, 150);
  });

  const drawConnections = () => {
    const maxDist = 130;
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        if (dist < maxDist) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = getLineColor();
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
  };

  const animate = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    particles.forEach(p => {
      p.update();
      p.draw();
    });
    
    drawConnections();
    animationFrameId = requestAnimationFrame(animate);
  };
  
  animate();
}

/**
 * 9. High-End AJAX Contact Submission Engine (capturing details and sending to pamarthijay@gmail.com)
 */
function initContactForm() {
  const form = document.getElementById('contact-form');
  const successPanel = document.getElementById('form-success');
  const errorPanel = document.getElementById('form-error');
  
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault(); // Stop standard full-page redirect
    
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalBtnText = submitBtn.textContent;
    
    // UI state transitions: loading
    submitBtn.textContent = 'Dispatched...';
    submitBtn.disabled = true;
    errorPanel.style.display = 'none';

    // Package captured details into JSON
    const formData = new FormData(form);
    const data = {};
    formData.forEach((value, key) => data[key] = value);

    // POST directly to FormSubmit's AJAX email delivery engine
    fetch(form.action, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify(data)
    })
    .then(response => {
      if (response.ok) {
        // Form submitted: Hide input card and overlay success panel
        form.style.display = 'none';
        successPanel.style.display = 'block';
      } else {
        throw new Error('Mailing endpoint failed');
      }
    })
    .catch(error => {
      // Submission error: restore controls and overlay warnings
      console.error('AJAX Dispatch Error:', error);
      submitBtn.textContent = originalBtnText;
      submitBtn.disabled = false;
      errorPanel.style.display = 'block';
    });
  });
}
