/* ====================================
   PAF-IAST Website — script.js
   ==================================== */

// ==============================
// 1. HERO SLIDER
// ==============================
(function () {
  const slides = document.querySelectorAll('.slide');
  const dots = document.querySelectorAll('.dot');
  let current = 0;
  let interval;

  function goTo(index) {
    slides[current].classList.remove('active');
    dots[current].classList.remove('active');
    current = (index + slides.length) % slides.length;
    slides[current].classList.add('active');
    dots[current].classList.add('active');
  }

  function next() { goTo(current + 1); }

  function startAuto() { interval = setInterval(next, 5000); }
  function stopAuto() { clearInterval(interval); }

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => { goTo(i); stopAuto(); startAuto(); });
  });

  startAuto();
})();

// ==============================
// 2. STICKY HEADER ON SCROLL
// ==============================
(function () {
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });
})();

// ==============================
// 3. BACK TO TOP BUTTON
// ==============================
(function () {
  const btn = document.getElementById('backToTop');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  });
  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();
// ==============================
// 4. MOBILE NAV TOGGLE
// ==============================
(function () {
  var toggle = document.getElementById('navToggle');
  var nav    = document.getElementById('mainNav');
  if (!toggle || !nav) return;

  toggle.addEventListener('click', function (e) {
    e.stopPropagation();
    nav.classList.toggle('open');
    toggle.innerHTML = nav.classList.contains('open')
      ? '<i class="fas fa-times"></i>'
      : '<i class="fas fa-bars"></i>';
  });

  document.addEventListener('click', function (e) {
    if (!e.target.closest('#header')) {
      nav.classList.remove('open');
      toggle.innerHTML = '<i class="fas fa-bars"></i>';
    }
  });
})();
// ==============================
// 5. ACTIVE NAV LINK ON SCROLL
// ==============================
(function () {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      const top = section.offsetTop - 120;
      if (window.scrollY >= top) current = section.id;
    });
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });
})();

// Scroll reveal handled by IntersectionObserver below (section 17)

// ==============================
// 7. COUNTER ANIMATION
// ==============================
(function () {
  const stats = document.querySelectorAll('.stat-item');
  let animated = false;

  function animateCounter(el, target) {
    const numEl = el.querySelector('.stat-num');
    let count = 0;
    const duration = 1800;
    const step = target / (duration / 16);

    const timer = setInterval(() => {
      count += step;
      if (count >= target) {
        count = target;
        clearInterval(timer);
      }
      numEl.textContent = Math.floor(count).toLocaleString();
    }, 16);
  }

  function checkStats() {
    if (animated) return;
    const statsBar = document.querySelector('.stats-bar');
    if (!statsBar) return;
    const top = statsBar.getBoundingClientRect().top;
    if (top < window.innerHeight - 80) {
      animated = true;
      stats.forEach(stat => {
        const target = parseInt(stat.dataset.target, 10);
        animateCounter(stat, target);
      });
    }
  }

  window.addEventListener('scroll', checkStats, { passive: true });
  checkStats();
})();

// ==============================
// 8. CONTACT FORM VALIDATION & EMAIL SENDING
// ==============================
(function () {
  const form = document.getElementById('contactForm');
  if (!form) return;

  // -- Validation Helpers --
  const getEl = id => document.getElementById(id);

  function showError(fieldId, errorId, msg) {
    const field = getEl(fieldId);
    const err = getEl(errorId);
    field.classList.add('invalid');
    field.classList.remove('valid');
    if (err) err.textContent = msg;
    return false;
  }

  function showValid(fieldId, errorId) {
    const field = getEl(fieldId);
    const err = getEl(errorId);
    field.classList.remove('invalid');
    field.classList.add('valid');
    if (err) err.textContent = '';
    return true;
  }

  function clearState(fieldId, errorId) {
    const field = getEl(fieldId);
    const err = getEl(errorId);
    field.classList.remove('invalid', 'valid');
    if (err) err.textContent = '';
  }

  function validateName() {
    const val = getEl('name').value.trim();
    if (!val) return showError('name', 'nameError', 'Full name is required.');
    if (val.length < 2) return showError('name', 'nameError', 'Name must be at least 2 characters.');
    if (!/^[a-zA-Z\s'-]+$/.test(val)) return showError('name', 'nameError', 'Name can only contain letters, spaces, hyphens, or apostrophes.');
    return showValid('name', 'nameError');
  }

  function validateEmail() {
    const val = getEl('email').value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!val) return showError('email', 'emailError', 'Email address is required.');
    if (!emailRegex.test(val)) return showError('email', 'emailError', 'Please enter a valid email address.');
    return showValid('email', 'emailError');
  }

  function validatePhone() {
    const val = getEl('phone').value.trim();
    if (!val) return showValid('phone', 'phoneError'); // optional
    const phoneRegex = /^[+\d\s\-()]{7,20}$/;
    if (!phoneRegex.test(val)) return showError('phone', 'phoneError', 'Please enter a valid phone number.');
    return showValid('phone', 'phoneError');
  }

  function validateSubject() {
    const val = getEl('subject').value;
    if (!val) return showError('subject', 'subjectError', 'Please select a subject.');
    return showValid('subject', 'subjectError');
  }

  function validateMessage() {
    const val = getEl('message').value.trim();
    if (!val) return showError('message', 'messageError', 'Message is required.');
    if (val.length < 20) return showError('message', 'messageError', 'Message must be at least 20 characters long.');
    if (val.length > 2000) return showError('message', 'messageError', 'Message must not exceed 2000 characters.');
    return showValid('message', 'messageError');
  }

  // Live validation on blur
  getEl('name').addEventListener('blur', validateName);
  getEl('email').addEventListener('blur', validateEmail);
  getEl('phone').addEventListener('blur', validatePhone);
  getEl('subject').addEventListener('blur', validateSubject);
  getEl('message').addEventListener('blur', validateMessage);

  // Clear error on input
  ['name', 'email', 'phone', 'subject', 'message'].forEach(id => {
    getEl(id).addEventListener('input', () => clearState(id, id + 'Error'));
  });

  // Character count for message
  const messageField = getEl('message');
  let charCountEl = document.createElement('small');
  charCountEl.style.cssText = 'color:#999;font-size:12px;text-align:right;display:block;margin-top:4px;';
  messageField.parentElement.appendChild(charCountEl);
  messageField.addEventListener('input', () => {
    const len = messageField.value.length;
    charCountEl.textContent = `${len} / 2000 characters`;
    charCountEl.style.color = len > 1800 ? '#e74c3c' : '#999';
  });

  // -- EmailJS Send (via fetch) --
  // Uses EmailJS public API with a service for sending real emails
  // To activate: replace SERVICE_ID, TEMPLATE_ID, PUBLIC_KEY from emailjs.com dashboard
  const EMAILJS_SERVICE_ID = 'service_pai41sk';   
  const EMAILJS_TEMPLATE_ID = 'template_k2m9ne4'; 
  const EMAILJS_PUBLIC_KEY = 'sKy37nHQ90sI37Ife';   
  const RECIPIENT_EMAIL = 'info@paf-iast.edu.pk';

  async function sendEmailViaEmailJS(templateParams) {
    const payload = {
      service_id: EMAILJS_SERVICE_ID,
      template_id: EMAILJS_TEMPLATE_ID,
      user_id: EMAILJS_PUBLIC_KEY,
      template_params: templateParams
    };
    const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    if (!response.ok) throw new Error(`EmailJS error: ${response.status}`);
    return response;
  }

  // -- Fallback: mailto link --
  function openMailtoFallback(data) {
    const subject = encodeURIComponent(`[PAF-IAST Website] ${data.subject} — from ${data.name}`);
    const body = encodeURIComponent(
      `Name: ${data.name}\nEmail: ${data.email}\nPhone: ${data.phone || 'N/A'}\nSubject: ${data.subject}\n\nMessage:\n${data.message}`
    );
    window.location.href = `mailto:${RECIPIENT_EMAIL}?subject=${subject}&body=${body}`;
  }

  // -- Form Submit --
  form.addEventListener('submit', async function (e) {
    e.preventDefault();

    const v1 = validateName();
    const v2 = validateEmail();
    const v3 = validatePhone();
    const v4 = validateSubject();
    const v5 = validateMessage();

    if (!(v1 && v2 && v3 && v4 && v5)) {
      // Scroll to first error
      const firstInvalid = form.querySelector('.invalid');
      if (firstInvalid) firstInvalid.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    const formData = {
      name: getEl('name').value.trim(),
      email: getEl('email').value.trim(),
      phone: getEl('phone').value.trim() || 'Not provided',
      subject: getEl('subject').value,
      message: getEl('message').value.trim(),
      to_email: RECIPIENT_EMAIL,
      sent_at: new Date().toLocaleString('en-PK', { timeZone: 'Asia/Karachi' })
    };

    // Show loader
    const btnText = getEl('btnText');
    const btnLoader = getEl('btnLoader');
    const submitBtn = getEl('submitBtn');
    const formSuccess = getEl('formSuccess');
    const formError = getEl('formError');

    btnText.style.display = 'none';
    btnLoader.style.display = 'inline-flex';
    submitBtn.disabled = true;
    formSuccess.style.display = 'none';
    formError.style.display = 'none';

    try {
      // Try EmailJS first
      if (EMAILJS_PUBLIC_KEY !== 'YOUR_PUBLIC_KEY') {
        await sendEmailViaEmailJS(formData);
        showSuccess();
      } else {
        // Fallback: open mailto
        openMailtoFallback(formData);
        showSuccess();
      }
    } catch (err) {
      console.error('EmailJS failed, falling back to mailto:', err);
      // Fallback to mailto
      openMailtoFallback(formData);
      showSuccess('Your email client will open to complete sending.');
    } finally {
      btnText.style.display = 'inline-flex';
      btnLoader.style.display = 'none';
      submitBtn.disabled = false;
    }

    function showSuccess(msg) {
      formSuccess.style.display = 'flex';
      if (msg) formSuccess.querySelector('i').insertAdjacentText('afterend', ' ' + msg);
      form.reset();
      document.querySelectorAll('.form-group input, .form-group textarea, .form-group select')
        .forEach(el => { el.classList.remove('valid', 'invalid'); });
      charCountEl.textContent = '';
      formSuccess.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setTimeout(() => { formSuccess.style.display = 'none'; }, 8000);
    }
  });
})();

// ==============================
// 9. SMOOTH SCROLL FOR ANCHOR LINKS
// ==============================
(function () {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });
})();

// ==============================
// 10. LOAD EMAILJS SDK DYNAMICALLY (optional enhancement)
// ==============================
(function () {
  // If you set up EmailJS, load their SDK for initialization
  // Uncomment and replace PUBLIC_KEY if using EmailJS:
  const script = document.createElement('script');
  script.src = 'https://cdn.jsdelivr.net/npm/@emailjs/browser@3/dist/email.min.js';
   script.onload = () => emailjs.init('sKy37nHQ90sI37Ife');
  document.head.appendChild(script);
})();

// ==============================
// 11. PAGE LOAD ANIMATION
// ==============================
(function () {
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.5s ease';
  window.addEventListener('load', () => {
    document.body.style.opacity = '1';
  });
})();

// ==============================
// 11. PAGE LOAD — CURTAIN EFFECT
// ==============================
(function () {
  const curtain = document.createElement('div');
  curtain.style.cssText = `
    position:fixed; inset:0; background:#003366;
    z-index:99999; display:flex; align-items:center; justify-content:center;
    flex-direction:column; gap:16px;
    transition: opacity 0.7s ease, transform 0.7s ease;
  `;
  curtain.innerHTML = `
    <div style="font-family:'Playfair Display',serif;font-size:32px;color:#fff;letter-spacing:3px;">PAF-IAST</div>
    <div style="font-size:12px;color:#c8a034;letter-spacing:4px;text-transform:uppercase;">Pak-Austria Fachhochschule</div>
    <div style="width:220px;height:3px;background:rgba(255,255,255,0.15);border-radius:3px;overflow:hidden;margin-top:8px;">
      <div id="loadBar" style="height:100%;width:0%;background:#c8a034;border-radius:3px;transition:width 0.05s linear;"></div>
    </div>
  `;
  document.body.appendChild(curtain);
  document.body.style.overflow = 'hidden';

  const bar = document.getElementById('loadBar');
  let progress = 0;
  const barTimer = setInterval(() => {
    progress += Math.random() * 18;
    if (progress >= 90) { progress = 90; clearInterval(barTimer); }
    if (bar) bar.style.width = progress + '%';
  }, 60);

  window.addEventListener('load', () => {
    if (bar) bar.style.width = '100%';
    setTimeout(() => {
      curtain.style.opacity = '0';
      curtain.style.transform = 'translateY(-100%)';
      document.body.style.overflow = '';
      setTimeout(() => curtain.remove(), 700);
    }, 400);
  });
})();

// ==============================
// 12. SCROLL PROGRESS BAR (gold top bar)
// ==============================
(function () {
  const bar = document.createElement('div');
  bar.style.cssText = `
    position:fixed; top:0; left:0; height:3px; width:0%;
    background: linear-gradient(90deg, #c8a034, #e0b84a);
    z-index:10001; transition:width 0.1s linear;
    box-shadow: 0 0 8px rgba(200,160,52,0.7);
  `;
  document.body.appendChild(bar);
  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = (scrollTop / docH * 100) + '%';
  }, { passive: true });
})();

// ==============================
// 13. PARALLAX HERO ON SCROLL
// ==============================
(function () {
  const slides = document.querySelectorAll('.slide');
  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    if (scrolled < window.innerHeight) {
      slides.forEach(s => {
        s.style.transform = `translateY(${scrolled * 0.3}px)`;
      });
      const heroContent = document.querySelector('.hero-content');
      if (heroContent) {
        heroContent.style.transform = `translateY(${scrolled * 0.12}px)`;
        heroContent.style.opacity = Math.max(0, 1 - scrolled / 500);
      }
    }
  }, { passive: true });
})();

// ==============================
// 14. TILT EFFECT ON CARDS
// ==============================
(function () {
  document.querySelectorAll('.program-card, .research-card, .testimonial-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(700px) rotateX(${-y * 7}deg) rotateY(${x * 7}deg) translateY(-6px)`;
      card.style.transition = 'transform 0.1s ease';
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      card.style.transition = 'transform 0.5s ease';
    });
  });
})();

// ==============================
// 15. MAGNETIC BUTTONS
// ==============================
(function () {
  document.querySelectorAll('.btn-primary').forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      btn.style.transform = `translate(${x * 0.12}px, ${y * 0.12}px) translateY(-2px)`;
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });
})();

// ==============================
// 16. GALLERY LIGHTBOX
// ==============================
(function () {
  const items = document.querySelectorAll('.gallery-item');
  if (!items.length) return;

  const lbStyle = document.createElement('style');
  lbStyle.textContent = `
    #paf-lightbox { display:none; position:fixed; inset:0; background:rgba(0,0,0,0.93); z-index:99998; align-items:center; justify-content:center; }
    #paf-lightbox.open { display:flex; animation: lbFadeIn 0.3s ease; }
    @keyframes lbFadeIn { from{opacity:0} to{opacity:1} }
    #lbCloseBtn { position:absolute;top:20px;right:28px;background:none;border:2px solid rgba(255,255,255,0.3);color:#fff;font-size:22px;cursor:pointer;width:44px;height:44px;border-radius:50%;display:flex;align-items:center;justify-content:center;transition:all 0.3s ease; }
    #lbCloseBtn:hover { background:#c8a034;border-color:#c8a034;color:#003366; }
    #lbImage { max-width:88vw; max-height:82vh; background-size:cover; background-position:center; border-radius:10px; box-shadow:0 30px 80px rgba(0,0,0,0.6); animation: lbZoomIn 0.35s cubic-bezier(0.22,1,0.36,1); }
    @keyframes lbZoomIn { from{opacity:0;transform:scale(0.8)} to{opacity:1;transform:scale(1)} }
  `;
  document.head.appendChild(lbStyle);

  const lb = document.createElement('div');
  lb.id = 'paf-lightbox';
  lb.innerHTML = `<button id="lbCloseBtn">&#x2715;</button><div id="lbImage"></div>`;
  document.body.appendChild(lb);

  items.forEach(item => {
    item.style.cursor = 'zoom-in';
    item.addEventListener('click', () => {
      const bg = item.style.backgroundImage;
      const img = document.getElementById('lbImage');
      img.style.cssText = `width:min(860px,88vw);height:min(520px,82vh);background-image:${bg};background-size:cover;background-position:center;border-radius:10px;box-shadow:0 30px 80px rgba(0,0,0,0.6);`;
      lb.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });

  function closeLb() { lb.classList.remove('open'); document.body.style.overflow = ''; }
  document.getElementById('lbCloseBtn').addEventListener('click', closeLb);
  lb.addEventListener('click', e => { if (e.target === lb) closeLb(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLb(); });
})();

// ==============================
// 17. SECTION REVEAL — DIRECTION BASED
// ==============================
(function () {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
})();