const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const lenis = typeof window.Lenis === 'function'
  ? new window.Lenis({ autoRaf: true, anchors: true, lerp: 0.12, syncTouch: false, stopInertiaOnNavigate: true })
  : null;

const progressBar = document.querySelector('.scroll-progress');
const parallaxImage = document.querySelector('[data-parallax]');
let motionFrame = 0;

function updateScrollEffects() {
  motionFrame = 0;
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  if (progressBar) progressBar.style.transform = `scaleX(${scrollable > 0 ? Math.min(1, window.scrollY / scrollable) : 0})`;
  if (parallaxImage && !reducedMotion.matches && window.innerWidth >= 768) {
    const offset = Math.max(-32, Math.min(32, -parallaxImage.parentElement.getBoundingClientRect().top * 0.1));
    parallaxImage.style.setProperty('--parallax-y', `${offset}px`);
  }
}

function scheduleScrollEffects() {
  if (!motionFrame) motionFrame = requestAnimationFrame(updateScrollEffects);
}

window.addEventListener('scroll', scheduleScrollEffects, { passive: true });
window.addEventListener('resize', scheduleScrollEffects, { passive: true });
scheduleScrollEffects();

if (!reducedMotion.matches && 'IntersectionObserver' in window) {
  const revealTargets = [...document.querySelectorAll('[data-reveal], .section .section-title, .section figure, .section .kicker, .section article:not(.service-card), #enquire form')]
    .filter((element) => !element.closest('[data-gallery-dialog]'))
    .filter((element) => element.hasAttribute('data-reveal') || !element.closest('[data-reveal]'));
  revealTargets.forEach((element, index) => {
    element.setAttribute('data-reveal', '');
    element.style.setProperty('--reveal-delay', `${(index % 3) * 65}ms`);
  });
  document.documentElement.classList.add('motion-ready');
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { rootMargin: '0px 0px -6% 0px', threshold: 0.08 });
  revealTargets.forEach((element) => revealObserver.observe(element));
}

const menuButton = document.querySelector('[data-menu-button]');
const mobileMenu = document.querySelector('[data-mobile-menu]');

if (menuButton && mobileMenu) {
  const setMenuOpen = (open) => {
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    mobileMenu.hidden = !open;
    document.body.classList.toggle('overflow-hidden', open);
    if (open) lenis?.stop(); else lenis?.start();
  };

  menuButton.addEventListener('click', () => setMenuOpen(menuButton.getAttribute('aria-expanded') !== 'true'));

  mobileMenu.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
    setMenuOpen(false);
  }));

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
      setMenuOpen(false);
      menuButton.focus();
    }
  });

  window.matchMedia('(min-width: 768px)').addEventListener('change', (event) => {
    if (event.matches) setMenuOpen(false);
  });
}

const galleryDialog = document.querySelector('[data-gallery-dialog]');
const galleryItems = [...document.querySelectorAll('[data-gallery-item]')];

if (galleryDialog && galleryItems.length) {
  const lightboxImage = galleryDialog.querySelector('[data-gallery-image]');
  const lightboxCaption = galleryDialog.querySelector('[data-gallery-caption]');
  let activeIndex = 0;

  const showImage = (index) => {
    activeIndex = (index + galleryItems.length) % galleryItems.length;
    const source = galleryItems[activeIndex].querySelector('img');
    lightboxImage.src = source.currentSrc || source.src;
    lightboxImage.alt = source.alt;
    lightboxCaption.textContent = `${source.alt} · ${activeIndex + 1} of ${galleryItems.length}`;
  };

  galleryItems.forEach((item, index) => item.addEventListener('click', () => {
    showImage(index);
    galleryDialog.showModal();
    lenis?.stop();
  }));

  galleryDialog.querySelector('[data-gallery-close]').addEventListener('click', () => galleryDialog.close());
  galleryDialog.querySelector('[data-gallery-prev]').addEventListener('click', () => showImage(activeIndex - 1));
  galleryDialog.querySelector('[data-gallery-next]').addEventListener('click', () => showImage(activeIndex + 1));
  galleryDialog.addEventListener('click', (event) => {
    if (event.target === galleryDialog) galleryDialog.close();
  });
  galleryDialog.addEventListener('close', () => {
    lightboxImage.removeAttribute('src');
    lenis?.start();
  });
  galleryDialog.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') showImage(activeIndex - 1);
    if (event.key === 'ArrowRight') showImage(activeIndex + 1);
  });
}

const enquiryForm = document.querySelector('[data-enquiry-form]');

if (enquiryForm) {
  const status = enquiryForm.querySelector('[data-form-status]');
  const submit = enquiryForm.querySelector('button[type="submit"]');

  enquiryForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    if (!enquiryForm.reportValidity()) return;

    const endpoint = enquiryForm.dataset.endpoint?.trim();
    const formData = new FormData(enquiryForm);
    const selectedServices = formData.getAll('services').join(', ');

    if (!selectedServices) {
      status.textContent = 'Choose at least one service so we can direct your enquiry correctly.';
      status.className = 'form-status is-visible is-error';
      enquiryForm.querySelector('[name="services"]')?.focus();
      return;
    }

    if (!endpoint) {
      const details = [
        `Name: ${formData.get('full_name')}`,
        `Email: ${formData.get('email')}`,
        `Phone: ${formData.get('phone')}`,
        `Event: ${formData.get('event_type')}`,
        `Date: ${formData.get('event_date') || 'Not confirmed'}`,
        `Venue or postcode: ${formData.get('venue_or_postcode')}`,
        `Guest count: ${formData.get('guest_count') || 'Not confirmed'}`,
        `Budget: ${formData.get('budget') || 'Not confirmed'}`,
        `Services: ${selectedServices}`,
        '',
        String(formData.get('event_details')),
      ].join('\n');

      const subject = encodeURIComponent(`Event enquiry from ${formData.get('full_name')}`);
      window.location.href = `mailto:info@olsedaevents.co.uk?subject=${subject}&body=${encodeURIComponent(details)}`;
      status.textContent = 'Your email app has been opened with your enquiry. Send the prepared message to complete your enquiry.';
      status.className = 'form-status is-visible is-success';
      return;
    }

    submit.disabled = true;
    submit.textContent = 'Sending…';
    status.className = 'form-status';

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        body: formData,
        headers: { Accept: 'application/json' },
      });
      if (!response.ok) throw new Error('Submission failed');
      enquiryForm.reset();
      status.textContent = 'Thank you. Your enquiry has been sent and Olseda Events will be in touch.';
      status.className = 'form-status is-visible is-success';
    } catch {
      status.innerHTML = 'We could not send your enquiry. Please call <a class="underline" href="tel:+447523288220">+44 7523 288220</a> or email <a class="underline" href="mailto:info@olsedaevents.co.uk">info@olsedaevents.co.uk</a>.';
      status.className = 'form-status is-visible is-error';
    } finally {
      submit.disabled = false;
      submit.textContent = 'Send my enquiry';
    }
  });
}
