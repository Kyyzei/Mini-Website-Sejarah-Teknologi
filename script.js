/* =============================================
   REVOLUSI INDUSTRI 4.0 - JavaScript Interactions
   ============================================= */

// ============ NAVBAR ============
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

// Scroll: add shadow & highlight active nav
window.addEventListener('scroll', () => {
  // Navbar shadow on scroll
  if (window.scrollY > 20) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  // Back to top visibility
  const backToTop = document.getElementById('backToTop');
  if (window.scrollY > 500) {
    backToTop.classList.add('visible');
  } else {
    backToTop.classList.remove('visible');
  }

  // Highlight active nav link based on scroll position
  const sections = document.querySelectorAll('section[id]');
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });

  // Trigger scroll reveal
  revealOnScroll();

  // Animate bar charts when visible
  animateBars();

  // Animate counters when visible
  animateCounters();
});

// Hamburger toggle
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navMenu.classList.toggle('open');
});

// Close menu on nav link click
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('open');
  });
});

// ============ SMOOTH SCROLL HELPER ============
function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

// ============ BACK TO TOP ============
document.getElementById('backToTop').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ============ SCROLL REVEAL ============
function revealOnScroll() {
  const reveals = document.querySelectorAll('.reveal');
  reveals.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 80) {
      el.classList.add('visible');
    }
  });
}

// ============ BAR CHART ANIMATION ============
let barsAnimated = false;
function animateBars() {
  if (barsAnimated) return;
  const chartBlock = document.querySelector('.chart-block');
  if (!chartBlock) return;
  const rect = chartBlock.getBoundingClientRect();
  if (rect.top < window.innerHeight - 100) {
    barsAnimated = true;
    const bars = document.querySelectorAll('.bar-fill');
    bars.forEach((bar, i) => {
      setTimeout(() => {
        bar.style.width = bar.style.getPropertyValue('--w');
      }, i * 120);
    });
  }
}

// ============ COUNTER ANIMATION ============
let countersAnimated = false;
function animateCounters() {
  if (countersAnimated) return;
  const statsBlock = document.querySelector('.stats-block');
  if (!statsBlock) return;
  const rect = statsBlock.getBoundingClientRect();
  if (rect.top < window.innerHeight - 100) {
    countersAnimated = true;
    const counters = document.querySelectorAll('.stat-number');
    counters.forEach(counter => {
      const target = parseInt(counter.getAttribute('data-target'), 10);
      const duration = 1800;
      const step = target / (duration / 16);
      let current = 0;
      const timer = setInterval(() => {
        current += step;
        if (current >= target) {
          current = target;
          clearInterval(timer);
        }
        counter.textContent = Math.floor(current).toLocaleString('id-ID');
      }, 16);
    });
  }
}

// ============ HERO CARD HOVER EFFECT ============
document.querySelectorAll('.hero-card').forEach(card => {
  card.addEventListener('mouseenter', function () {
    this.style.background = 'linear-gradient(135deg, #f8f7ff, #eef2ff)';
  });
  card.addEventListener('mouseleave', function () {
    this.style.background = '';
  });
});

// ============ PILLAR CARD ANIMATIONS ============
document.querySelectorAll('.pillar-card').forEach((card, i) => {
  card.style.transitionDelay = `${i * 0.08}s`;
});

// ============ TABLE ROW HOVER ============
document.querySelectorAll('.rev-table tbody tr').forEach(row => {
  row.addEventListener('mouseenter', function () {
    if (!this.classList.contains('active-row')) {
      this.style.background = 'rgba(99,102,241,0.03)';
    }
  });
  row.addEventListener('mouseleave', function () {
    if (!this.classList.contains('active-row')) {
      this.style.background = '';
    }
  });
});

// ============ TIMELINE DOT PULSE ============
function animateTimeline() {
  const activeDot = document.querySelector('.tl-item.active .tl-dot');
  if (activeDot) {
    setInterval(() => {
      activeDot.style.boxShadow = '0 0 0 8px rgba(99,102,241,0.15)';
      setTimeout(() => {
        activeDot.style.boxShadow = '0 0 0 4px rgba(99,102,241,0.2)';
      }, 600);
    }, 1200);
  }
}

// ============ CYBER CARD INTERACTIVE ============
document.querySelectorAll('.cyber-card').forEach(card => {
  card.addEventListener('click', function () {
    const example = this.querySelector('.cyber-example');
    if (example) {
      example.style.transform = example.style.transform === 'scale(1.03)' ? '' : 'scale(1.03)';
    }
  });
});

// ============ PROGRESS BAR FOR SECURITY CARDS ============
function addSecurityProgress() {
  const secCards = document.querySelectorAll('.sec-card');
  secCards.forEach(card => {
    const progressBar = document.createElement('div');
    progressBar.style.cssText = `
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      height: 3px;
      background: linear-gradient(90deg, #6366f1, #06b6d4);
      border-radius: 0 0 16px 16px;
      transform: scaleX(0);
      transform-origin: left;
      transition: transform 0.4s ease;
    `;
    card.style.overflow = 'hidden';
    card.appendChild(progressBar);

    card.addEventListener('mouseenter', () => {
      progressBar.style.transform = 'scaleX(1)';
    });
    card.addEventListener('mouseleave', () => {
      progressBar.style.transform = 'scaleX(0)';
    });
  });
}

// ============ WORK CARD COUNTER ============
function initWorkCardTags() {
  document.querySelectorAll('.tool-tag').forEach((tag, i) => {
    tag.style.animationDelay = `${i * 0.1}s`;
  });
}

// ============ TOOLTIP FOR STAT CARDS ============
document.querySelectorAll('.stat-card').forEach(card => {
  card.addEventListener('mouseenter', function () {
    this.style.transform = 'translateY(-8px) scale(1.03)';
    this.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
  });
  card.addEventListener('mouseleave', function () {
    this.style.transform = '';
  });
});

// ============ KT ITEMS STAGGER ============
function staggerKtItems() {
  document.querySelectorAll('.kt-item').forEach((item, i) => {
    item.style.transitionDelay = `${i * 0.06}s`;
  });
}

// ============ FOOTER LINK HOVER ============
document.querySelectorAll('.footer-nav a').forEach(a => {
  a.addEventListener('mouseenter', function () {
    this.style.letterSpacing = '0.5px';
  });
  a.addEventListener('mouseleave', function () {
    this.style.letterSpacing = '';
  });
});

// ============ CONCLUSION QUOTE TYPING EFFECT ============
function initQuoteEffect() {
  const quote = document.querySelector('.conclusion-quote blockquote');
  if (!quote) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.borderLeft = '4px solid rgba(99,102,241,0.5)';
        entry.target.style.paddingLeft = '20px';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  observer.observe(quote);
}

// ============ KEYBOARD NAVIGATION ============
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    hamburger.classList.remove('active');
    navMenu.classList.remove('open');
  }
});

// ============ IMPACT BOX HOVER DETAIL ============
document.querySelectorAll('.impact-box li').forEach(li => {
  li.addEventListener('mouseenter', function () {
    this.style.transform = 'translateX(6px)';
    this.style.transition = 'transform 0.2s ease';
  });
  li.addEventListener('mouseleave', function () {
    this.style.transform = '';
  });
});

// ============ PP-ITEM HOVER ============
document.querySelectorAll('.pp-item').forEach(item => {
  item.addEventListener('mouseenter', function () {
    this.style.borderColor = 'rgba(99,102,241,0.3)';
    this.style.background = 'linear-gradient(135deg, #f8f7ff, #eef2ff)';
  });
  item.addEventListener('mouseleave', function () {
    this.style.borderColor = '';
    this.style.background = '';
  });
});

// ============ INIT ALL ============
function init() {
  revealOnScroll();
  animateBars();
  animateCounters();
  animateTimeline();
  addSecurityProgress();
  initWorkCardTags();
  staggerKtItems();
  initQuoteEffect();

  // Add reveal class to items that need it but don't have it in initial load
  document.querySelectorAll('.work-card, .sec-card, .conc-card, .kt-item').forEach(el => {
    if (!el.classList.contains('reveal')) {
      el.classList.add('reveal');
    }
  });

  // Re-run reveal
  setTimeout(revealOnScroll, 100);
}

document.addEventListener('DOMContentLoaded', init);

// Safety: run on load too
window.addEventListener('load', () => {
  revealOnScroll();
  animateBars();
  animateCounters();
});
