/* =============================================
   BUILDORA ESTATES — script.js
   Features:
   - Mobile nav toggle
   - Scroll reveal (IntersectionObserver)
   - Animated counters
   - Project filter
   - Form validation
   - Newsletter
   - Lightbox
   - Smooth scrolling
   - Back to top
   ============================================= */

/* ===========================
   DATA
   =========================== */
const projects = [
  {
    name: 'Palm View Villas',
    location: 'Al Barsha, Dubai',
    price: '$189/night',
    rating: '4.8',
    img: 'images/project-1.jpg',
    category: 'Villa'
  },
  {
    name: 'Mykonos Damac Lagoons',
    location: 'Damac Hills, Dubai',
    price: '$447/night',
    rating: '4.9',
    img: 'images/project-2.jpg',
    category: 'Apartment'
  },
  {
    name: 'Verdana 2 Residence',
    location: 'Continental Marina, Dubai',
    price: '$231/night',
    rating: '4.7',
    img: 'images/project-3.jpg',
    category: 'Villa'
  },
  {
    name: 'Skyline Business Hub',
    location: 'Downtown, Dubai',
    price: '$320/night',
    rating: '4.6',
    img: 'images/project-4.jpg',
    category: 'Commercial'
  },
  {
    name: 'Azure Heights',
    location: 'JBR, Dubai',
    price: '$275/night',
    rating: '4.8',
    img: 'images/project-5.jpg',
    category: 'Apartment'
  },
  {
    name: 'Coral Sands Estate',
    location: 'Palm Jumeirah, Dubai',
    price: '$560/night',
    rating: '5.0',
    img: 'images/project-6.jpg',
    category: 'Villa'
  }
];

/* ===========================
   NAVBAR — scroll + hamburger
   =========================== */
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  if (window.scrollY > 40) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  toggleBackToTop();
});

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navLinks.classList.toggle('open');
  document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
});

// Close menu when link clicked
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navLinks.classList.remove('open');
    document.body.style.overflow = '';
  });
});

/* ===========================
   SMOOTH SCROLLING
   =========================== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 76;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

/* ===========================
   SCROLL REVEAL
   =========================== */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const delay = el.dataset.delay ? parseInt(el.dataset.delay) : 0;

        setTimeout(() => {
          el.classList.add('visible');
        }, delay);

        revealObserver.unobserve(el);
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -50px 0px' }
);

function initReveal() {
  document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => {
    revealObserver.observe(el);
  });
}

initReveal();

/* ===========================
   COUNTER ANIMATION
   =========================== */
let countersStarted = false;

function animateCounter(el) {
  const target = parseInt(el.dataset.target);
  const duration = 2000;
  const step = target / (duration / 16);
  let current = 0;

  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    el.textContent = Math.floor(current);
  }, 16);
}

const statsObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !countersStarted) {
        countersStarted = true;
        document.querySelectorAll('.stat-num').forEach(animateCounter);
      }
    });
  },
  { threshold: 0.3 }
);

const statsSection = document.getElementById('stats');
if (statsSection) {
  statsObserver.observe(statsSection);
}

/* ===========================
   PROJECT FILTER
   =========================== */
const filterBtns = document.querySelectorAll('.proj-btn');
const projectCards = document.querySelectorAll('.project-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    // Active state
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;

    projectCards.forEach(card => {
      const cat = card.dataset.category;
      const matches = filter === 'all' || cat === filter;

      if (matches) {
        card.classList.remove('hidden');
        // Trigger re-reveal
        card.classList.remove('visible');
        void card.offsetWidth; // reflow
        setTimeout(() => card.classList.add('visible'), 50);
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

/* ===========================
   HERO SEARCH
   =========================== */
function handleSearch() {
  const val = document.getElementById('heroSearch').value.trim();
  if (val) {
    // Scroll to projects and highlight
    const projectsSection = document.getElementById('projects');
    if (projectsSection) {
      const offset = 76;
      const top = projectsSection.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
    showToast(`Searching for: "${val}"`, 'hero-toast');
  } else {
    // Shake animation
    const search = document.querySelector('.hero-search');
    search.style.animation = 'shake 0.4s ease';
    setTimeout(() => (search.style.animation = ''), 400);
  }
}

document.getElementById('heroSearch').addEventListener('keydown', (e) => {
  if (e.key === 'Enter') handleSearch();
});

/* ===========================
   NEWSLETTER
   =========================== */
function handleNewsletter() {
  const input = document.getElementById('newsletterEmail');
  const toast = document.getElementById('newsletterToast');
  const val = input.value.trim();

  if (!val) {
    toast.textContent = 'Please enter your email address.';
    toast.style.color = '#e88';
    return;
  }

  if (!isValidEmail(val)) {
    toast.textContent = 'Please enter a valid email address.';
    toast.style.color = '#e88';
    return;
  }

  toast.textContent = 'You\'re subscribed! Welcome to Buildora.';
  toast.style.color = 'var(--gold-light)';
  input.value = '';

  setTimeout(() => {
    toast.textContent = '';
  }, 5000);
}

document.getElementById('newsletterEmail').addEventListener('keydown', (e) => {
  if (e.key === 'Enter') handleNewsletter();
});

/* ===========================
   CONTACT FORM VALIDATION
   =========================== */
function handleContact(e) {
  e.preventDefault();

  const name = document.getElementById('cName');
  const email = document.getElementById('cEmail');
  const message = document.getElementById('cMessage');
  const nameError = document.getElementById('nameError');
  const emailError = document.getElementById('emailError');
  const msgError = document.getElementById('msgError');
  const formSuccess = document.getElementById('formSuccess');

  // Reset
  [name, email, message].forEach(el => el.classList.remove('error'));
  [nameError, emailError, msgError].forEach(el => (el.textContent = ''));
  formSuccess.textContent = '';

  let valid = true;

  if (!name.value.trim() || name.value.trim().length < 2) {
    nameError.textContent = 'Please enter your full name (min. 2 characters).';
    name.classList.add('error');
    valid = false;
  }

  if (!email.value.trim() || !isValidEmail(email.value.trim())) {
    emailError.textContent = 'Please enter a valid email address.';
    email.classList.add('error');
    valid = false;
  }

  if (!message.value.trim() || message.value.trim().length < 10) {
    msgError.textContent = 'Message must be at least 10 characters.';
    message.classList.add('error');
    valid = false;
  }

  if (!valid) return;

  // Success state
  const btn = e.target.querySelector('button[type="submit"]');
  const originalText = btn.innerHTML;

  btn.disabled = true;
  btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending...';

  setTimeout(() => {
    btn.disabled = false;
    btn.innerHTML = originalText;
    formSuccess.textContent = 'Message sent! We\'ll get back to you within 24 hours.';
    name.value = '';
    email.value = '';
    document.getElementById('cSubject').value = '';
    message.value = '';

    setTimeout(() => {
      formSuccess.textContent = '';
    }, 6000);
  }, 1400);
}

/* ===========================
   LIGHTBOX
   =========================== */
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxInfo = document.getElementById('lightboxInfo');

function openLightbox(index) {
  const p = projects[index];
  if (!p) return;

  lightboxImg.src = p.img;
  lightboxImg.alt = p.name;
  lightboxImg.onerror = () => {
    lightboxImg.style.display = 'none';
    document.querySelector('.lightbox-img-wrap').style.background = 'linear-gradient(135deg, var(--light-gray), var(--gold-pale))';
  };

  lightboxInfo.innerHTML = `
    <h3>${p.name}</h3>
    <p style="margin-bottom:0.5rem;"><i class="fa-solid fa-location-dot" style="color:var(--gold);margin-right:0.3rem;"></i>${p.location}</p>
    <p><i class="fa-solid fa-tag" style="color:var(--gold);margin-right:0.3rem;"></i>From <strong>${p.price}</strong> &nbsp;|&nbsp; <i class="fa-solid fa-star" style="color:var(--gold);margin-right:0.3rem;"></i><strong>${p.rating}</strong> rating</p>
  `;

  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox(e) {
  if (!e || e.target === lightbox || e.currentTarget.classList.contains('lightbox-close')) {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
    setTimeout(() => {
      lightboxImg.src = '';
      lightboxImg.style.display = '';
    }, 300);
  }
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeLightbox({ target: lightbox });
});

/* ===========================
   BACK TO TOP
   =========================== */
const backToTop = document.getElementById('backToTop');

function toggleBackToTop() {
  if (window.scrollY > 400) {
    backToTop.classList.add('visible');
  } else {
    backToTop.classList.remove('visible');
  }
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ===========================
   HELPER: EMAIL VALIDATION
   =========================== */
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/* ===========================
   HELPER: TOAST NOTIFICATION
   =========================== */
function showToast(msg, id) {
  let el = document.getElementById(id);
  if (!el) {
    el = document.createElement('div');
    el.id = id;
    el.style.cssText = `
      position: fixed;
      bottom: 5rem;
      left: 50%;
      transform: translateX(-50%);
      background: var(--charcoal);
      color: var(--white);
      padding: 0.75rem 1.5rem;
      border-radius: 100px;
      font-size: 0.85rem;
      font-weight: 500;
      z-index: 9999;
      box-shadow: 0 8px 32px rgba(0,0,0,0.2);
      opacity: 0;
      transition: opacity 0.3s ease;
    `;
    document.body.appendChild(el);
  }
  el.textContent = msg;
  el.style.opacity = '1';
  setTimeout(() => {
    el.style.opacity = '0';
  }, 3000);
}

/* ===========================
   SHAKE KEYFRAME (CSS inject)
   =========================== */
const shakeStyle = document.createElement('style');
shakeStyle.textContent = `
  @keyframes shake {
    0%, 100% { transform: translateX(0); }
    20% { transform: translateX(-8px); }
    40% { transform: translateX(8px); }
    60% { transform: translateX(-6px); }
    80% { transform: translateX(6px); }
  }
`;
document.head.appendChild(shakeStyle);

/* ===========================
   HERO FADE-IN ON LOAD
   =========================== */
window.addEventListener('load', () => {
  document.querySelectorAll('.hero .reveal-left, .hero .reveal-right').forEach((el, i) => {
    setTimeout(() => el.classList.add('visible'), 200 + i * 150);
  });
});