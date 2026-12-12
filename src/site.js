const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let lenis = null;
function configureSmoothScroll() {
  lenis?.destroy();
  lenis = null;
  if (!reducedMotion.matches && typeof window.Lenis === 'function') {
    lenis = new window.Lenis({ autoRaf: true, smoothWheel: true, syncTouch: false, lerp: 0.12, anchors: false, allowNestedScroll: true });
    if (document.body.classList.contains('overflow-hidden') || document.querySelector('.gallery-lightbox[open]')) lenis.stop();
  }
}
configureSmoothScroll();
reducedMotion.addEventListener('change', configureSmoothScroll);

function scrollToElement(target, complete) {
  if (lenis) {
    // Sync actual native position before calculating a destination, including browser focus scrolling.
    lenis.resize();
    const top = target.getBoundingClientRect().top + window.scrollY;
    lenis.scrollTo(top, { duration: .8, lerp: 0, onComplete: complete });
  } else {
    target.scrollIntoView({ behavior: reducedMotion.matches ? 'instant' : 'smooth', block: 'start' });
    complete?.();
  }
}

document.addEventListener('click', event => {
  const link = event.target.closest?.('a[href^="#"]');
  if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const hash = link.getAttribute('href');
  if (!hash || hash === '#') return;
  const target = document.getElementById(decodeURIComponent(hash.slice(1)));
  if (!target) return;
  event.preventDefault();
  history.pushState(null, '', hash);
  scrollToElement(target, () => {
    if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
  });
});

const siteHeader = document.querySelector('.site-header');
if (siteHeader) {
  const measureHeader = () => document.documentElement.style.setProperty('--site-header-height', `${siteHeader.getBoundingClientRect().height}px`);
  measureHeader();
  if ('ResizeObserver' in window) new ResizeObserver(measureHeader).observe(siteHeader);
}

const menuButton = document.querySelector('[data-menu-button]');
const mobileMenu = document.querySelector('[data-mobile-menu]');

if (menuButton && mobileMenu) {
  const setMenuOpen = (open) => {
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    mobileMenu.hidden = !open;
    document.body.classList.toggle('overflow-hidden', open);
    if (open) { lenis?.stop(); mobileMenu.querySelector('a')?.focus(); } else lenis?.start();
  };

  menuButton.addEventListener('click', () => setMenuOpen(menuButton.getAttribute('aria-expanded') !== 'true'));

  mobileMenu.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
    setMenuOpen(false);
  }));

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Tab' && menuButton.getAttribute('aria-expanded') === 'true') {
      const controls = [menuButton, ...mobileMenu.querySelectorAll('a')];
      const first = controls[0], last = controls.at(-1);
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
    if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
      setMenuOpen(false);
      menuButton.focus();
    }
  });

  window.matchMedia('(min-width: 1024px)').addEventListener('change', (event) => {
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
    lightboxCaption.textContent = `${source.alt} — ${activeIndex + 1} of ${galleryItems.length}`;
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
  const panels = [...enquiryForm.querySelectorAll('[data-wizard-step]')];
  const meter = enquiryForm.querySelector('[data-wizard-meter]');
  const next = enquiryForm.querySelector('[data-wizard-next]');
  const back = enquiryForm.querySelector('[data-wizard-back]');
  const serviceInputs = [...enquiryForm.querySelectorAll('[name="services"]')];
  const servicesError = enquiryForm.querySelector('#services-error');
  const review = enquiryForm.querySelector('[data-wizard-review]');
  let currentStep = 0;
  let sending = false;

  // Without JavaScript all fields and the submit button remain available.
  enquiryForm.noValidate = true;
  enquiryForm.querySelector('[data-wizard-progress]').hidden = false;

  enquiryForm.querySelectorAll('.field input, .field select, .field textarea, [name="privacy_consent"]').forEach((field) => {
    const error = document.createElement('span');
    error.id = `${field.id}-error`;
    error.className = 'field-error';
    error.setAttribute('aria-live', 'polite');
    if (field.name === 'privacy_consent') field.closest('label').after(error); else field.after(error);
    field.setAttribute('aria-describedby', error.id);
    const validate = () => {
      error.textContent = field.validity.valid ? '' : field.validationMessage;
      field.setAttribute('aria-invalid', String(!field.validity.valid));
    };
    field.addEventListener('blur', validate);
    field.addEventListener('invalid', validate);
    field.addEventListener('input', () => { if (field.getAttribute('aria-invalid') === 'true') validate(); });
  });

  const updateServices = (showError = false) => {
    const valid = serviceInputs.some(input => input.checked);
    serviceInputs[0].setCustomValidity(valid ? '' : 'Choose at least one service.');
    servicesError.textContent = valid || !showError ? '' : 'Choose at least one service.';
    serviceInputs.forEach(input => input.setAttribute('aria-invalid', String(!valid && showError)));
    return valid;
  };
  serviceInputs.forEach(input => input.addEventListener('change', () => updateServices(Boolean(servicesError.textContent))));

  const buildReview = () => {
    const data = new FormData(enquiryForm);
    const value = name => String(data.get(name) || 'Not confirmed');
    const date = data.get('event_date');
    const groups = [
      ['Event details', 0, [['Occasion', value('event_type')], ['Date', date ? new Date(`${date}T12:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) : 'Not confirmed'], ['Venue or postcode', value('venue_or_postcode')], ['Guests', value('guest_count')]]],
      ['Services and ideas', 1, [['Services', data.getAll('services').join(', ')], ['Your ideas', value('event_details')], ['Budget', value('budget')]]],
      ['Contact details', 2, [['Name', value('full_name')], ['Email', value('email')], ['Phone', value('phone')]]],
    ];
    review.replaceChildren();
    groups.forEach(([title, step, rows]) => {
      const group = document.createElement('div'); group.className = 'wizard-review-group';
      const heading = document.createElement('div'); heading.className = 'wizard-review-heading';
      const label = document.createElement('strong'); label.textContent = title;
      const edit = document.createElement('button'); edit.type = 'button'; edit.textContent = 'Edit'; edit.setAttribute('aria-label', `Edit ${title.toLowerCase()}`);
      edit.addEventListener('click', () => showStep(step));
      heading.append(label, edit);
      const list = document.createElement('dl');
      rows.forEach(([label, value]) => {
        const row = document.createElement('div');
        const term = document.createElement('dt'); term.textContent = label;
        const description = document.createElement('dd'); description.textContent = value;
        row.append(term, description); list.append(row);
      });
      group.append(heading, list); review.append(group);
    });
  };

  function showStep(index, focus = true) {
    currentStep = index;
    panels.forEach((panel, i) => { panel.hidden = i !== index; });
    meter.value = index + 1;
    meter.textContent = `Step ${index + 1} of ${panels.length}`;
    enquiryForm.querySelector('[data-step-status]').textContent = `Step ${index + 1} of ${panels.length}`;
    next.hidden = index === panels.length - 1;
    back.hidden = index === 0;
    submit.hidden = index !== panels.length - 1;
    if (index === panels.length - 1) buildReview();
    if (focus) {
      const legend = panels[index].querySelector('legend');
      legend.tabIndex = -1; legend.focus({ preventScroll: true });
      if (enquiryForm.getBoundingClientRect().top < 0) scrollToElement(enquiryForm);
    }
  }

  function validateStep(index) {
    if (index === 1) updateServices(true);
    const invalid = [...panels[index].querySelectorAll('input, select, textarea')].find(field => !field.validity.valid);
    if (!invalid) return true;
    showStep(index, false);
    invalid.reportValidity(); invalid.focus();
    return false;
  }

  function advance(target) {
    if (sending) return;
    if (target > currentStep) {
      for (let i = currentStep; i < target; i++) if (!validateStep(i)) return;
    }
    status.className = 'form-status';
    showStep(target);
  }

  next.addEventListener('click', () => advance(currentStep + 1));
  back.addEventListener('click', () => advance(currentStep - 1));
  showStep(0, false);

  enquiryForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (sending) return;
    if (currentStep < panels.length - 1) { advance(currentStep + 1); return; }
    for (let i = 0; i < panels.length; i++) if (!validateStep(i)) return;

    const endpoint = enquiryForm.dataset.endpoint?.trim();
    const formData = new FormData(enquiryForm);
    if (!endpoint) {
      const details = [
        `Name: ${formData.get('full_name')}`, `Email: ${formData.get('email')}`, `Phone: ${formData.get('phone')}`,
        `Event: ${formData.get('event_type')}`, `Date: ${formData.get('event_date') || 'Not confirmed'}`,
        `Venue or postcode: ${formData.get('venue_or_postcode')}`, `Guest count: ${formData.get('guest_count') || 'Not confirmed'}`,
        `Budget: ${formData.get('budget') || 'Not confirmed'}`, `Services: ${formData.getAll('services').join(', ')}`, '', String(formData.get('event_details')),
      ].join('\n');
      window.location.href = `mailto:info@olsedaevents.co.uk?subject=${encodeURIComponent(`Event enquiry from ${formData.get('full_name')}`)}&body=${encodeURIComponent(details)}`;
      status.textContent = 'Your email app has been opened with your enquiry. Send the prepared message to complete your enquiry.';
      status.className = 'form-status is-visible is-success'; status.focus();
      return;
    }

    sending = true;
    submit.disabled = true; submit.textContent = 'Sending…';
    back.disabled = true;
    status.className = 'form-status';
    try {
      const response = await fetch(endpoint, { method: 'POST', body: formData, headers: { Accept: 'application/json' } });
      if (!response.ok) throw new Error('Submission failed');
      enquiryForm.reset();
      status.textContent = 'Thank you. Your enquiry has been sent to Olseda Events.';
      status.className = 'form-status is-visible is-success';
      panels.forEach(panel => { panel.hidden = true; });
      enquiryForm.querySelector('[data-wizard-progress]').hidden = true;
      enquiryForm.querySelector('.wizard-actions').hidden = true;
      enquiryForm.querySelector('.wizard-delivery-note').hidden = true;
    } catch {
      status.textContent = 'Your enquiry could not be sent. Your details are saved in this form. Try again, or call +44 7523 288220.';
      status.className = 'form-status is-visible is-error';
    } finally {
      sending = false;
      submit.disabled = false; submit.textContent = 'Send my enquiry'; back.disabled = false;
      status.focus();
    }
  });
}


// Scroll movement is scoped to the process deck and never intercepts scrolling.
const processSections = [...document.querySelectorAll('[data-process-section]')];
if (processSections.length) {
  const compactViewport = window.matchMedia('(max-height: 639px)');
  let processFrame = 0;
  let deckVisible = true;
  const renderProcessDeck = () => {
    processFrame = 0;
    const enabled = !reducedMotion.matches && !compactViewport.matches;
    processSections.forEach(section => {
      section.classList.toggle('process-motion', enabled);
      const cards = [...section.querySelectorAll('.process-card-wrap')];
      cards.forEach((wrapper, index) => {
        const card = wrapper.querySelector('.process-card');
        if (!enabled) {
          card.style.removeProperty('--card-scale'); card.style.removeProperty('--card-lift');
          wrapper.querySelector('.process-imprint').style.removeProperty('--imprint-offset');
          return;
        }
        const rect = wrapper.getBoundingClientRect();
        const next = cards[index + 1]?.getBoundingClientRect();
        const stickyTop = parseFloat(getComputedStyle(wrapper).top);
        const overlap = next ? Math.max(0, Math.min(1, 1 - (next.top - stickyTop) / rect.height)) : 0;
        card.style.setProperty('--card-scale', String(1 - overlap * .035));
        card.style.setProperty('--card-lift', `${-overlap * 10}px`);
        const depth = Math.max(-1, Math.min(1, (innerHeight / 2 - rect.top - rect.height / 2) / innerHeight));
        wrapper.querySelector('.process-imprint').style.setProperty('--imprint-offset', `${depth * 16}px`);
      });
    });
  };
  const scheduleProcessDeck = () => { if (!processFrame) processFrame = requestAnimationFrame(renderProcessDeck); };
  window.addEventListener('scroll', () => { if (deckVisible) scheduleProcessDeck(); }, { passive: true });
  window.addEventListener('resize', scheduleProcessDeck, { passive: true });
  reducedMotion.addEventListener('change', scheduleProcessDeck);
  compactViewport.addEventListener('change', scheduleProcessDeck);
  if ('IntersectionObserver' in window) {
    const visible = new Set();
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => { if (entry.isIntersecting) visible.add(entry.target); else visible.delete(entry.target); });
      deckVisible = visible.size > 0;
      if (deckVisible) scheduleProcessDeck();
    }, { rootMargin: '100px' });
    processSections.forEach(section => observer.observe(section));
  }
  scheduleProcessDeck();
}


// One-time, short entrances on every template. Content is visible without this enhancement.
let entranceObserver;
function configureEntrances() {
  entranceObserver?.disconnect();
  document.documentElement.classList.remove('motion-enabled');
  if (reducedMotion.matches || !('IntersectionObserver' in window)) return;
  const targets = [...document.querySelectorAll('main h1, .album-intro, .album-explore, .editorial-intro-aside, .page-hero-media, .section-heading, .service-card, .story-section .shell > div, .story-section figure, .catering-gallery-item, .celebration-album .section-title, .celebration-album figure, .process-heading, .client-feedback .shell, .enquiry-section .shell > div:first-child, .event-wizard, .faq-section details, .privacy-content .shell > div, .related-services .group, .footer-brand, .footer-group')];
  targets.forEach(target => { target.setAttribute('data-enter', ''); });
  entranceObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-entered');
        entranceObserver.unobserve(entry.target);
      }
    });
  }, { threshold: .04, rootMargin: '0px 0px -16px 0px' });
  document.documentElement.classList.add('motion-enabled');
  targets.forEach(target => entranceObserver.observe(target));
}
configureEntrances();
reducedMotion.addEventListener('change', configureEntrances);
document.addEventListener('focusin', event => {
  const entrance = event.target.closest?.('[data-enter]');
  if (entrance) entrance.classList.add('is-entered');
});
