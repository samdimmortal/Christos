(function () {
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', function () {
      const isHidden = mobileMenu.hasAttribute('hidden');
      if (isHidden) {
        mobileMenu.removeAttribute('hidden');
        mobileMenuBtn.setAttribute('aria-expanded', 'true');
      } else {
        mobileMenu.setAttribute('hidden', '');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  const chips = document.querySelectorAll('.locality-chip');
  const cards = document.querySelectorAll('[data-apartment-card]');

  function setLocalityFilter(locality) {
    chips.forEach(function (chip) {
      const isMatch = chip.getAttribute('data-locality-filter') === locality;
      chip.setAttribute('aria-pressed', isMatch ? 'true' : 'false');
      if (isMatch) {
        chip.classList.remove('bg-light-surface-container-lowest', 'text-light-on-surface', 'border', 'border-light-outline-variant', 'hover:bg-light-surface-container-low');
        chip.classList.add('bg-light-primary', 'text-light-on-primary');
      } else {
        chip.classList.remove('bg-light-primary', 'text-light-on-primary');
        chip.classList.add('bg-light-surface-container-lowest', 'text-light-on-surface', 'border', 'border-light-outline-variant', 'hover:bg-light-surface-container-low');
      }
    });

    cards.forEach(function (card) {
      const cardLocality = card.getAttribute('data-locality');
      if (locality === 'all' || cardLocality === locality) {
        card.removeAttribute('hidden');
      } else {
        card.setAttribute('hidden', '');
      }
    });
  }

  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      setLocalityFilter(chip.getAttribute('data-locality-filter'));
    });
  });

  document.querySelectorAll('[data-room-gallery]').forEach(function (gallery) {
    const mainImg = gallery.querySelector('[data-gallery-main]');
    const labelEl = gallery.querySelector('[data-gallery-label]');
    const countEl = gallery.querySelector('[data-gallery-count]');
    let thumbs = Array.from(gallery.querySelectorAll('[data-gallery-thumb]'));
    const prevBtn = gallery.querySelector('[data-gallery-prev]');
    const nextBtn = gallery.querySelector('[data-gallery-next]');
    let currentIndex = 0;

    function setSlide(index) {
      if (!thumbs.length || !mainImg) return;
      currentIndex = (index + thumbs.length) % thumbs.length;
      const active = thumbs[currentIndex];
      const src = active.getAttribute('data-src');
      const label = active.getAttribute('data-label') || 'Foto';
      const thumbImg = active.querySelector('img');
      if (src) mainImg.src = src;
      if (thumbImg && thumbImg.alt) mainImg.alt = thumbImg.alt;
      if (labelEl) labelEl.textContent = label;
      if (countEl) countEl.textContent = (currentIndex + 1) + '/' + thumbs.length;

      thumbs.forEach(function (thumb, idx) {
        if (idx === currentIndex) {
          thumb.classList.add('ring-2', 'ring-light-primary');
          thumb.classList.remove('opacity-70');
          thumb.setAttribute('aria-current', 'true');
        } else {
          thumb.classList.remove('ring-2', 'ring-light-primary');
          thumb.classList.add('opacity-70');
          thumb.removeAttribute('aria-current');
        }
      });
    }

    thumbs.forEach(function (thumb) {
      thumb.addEventListener('click', function () {
        setSlide(thumbs.indexOf(thumb));
      });
    });

    // Photos that are missing from assets/images are left out of the gallery.
    thumbs.slice().forEach(function (thumb) {
      const img = thumb.querySelector('img');
      if (!img) return;
      function drop() {
        const active = thumbs[currentIndex];
        thumb.remove();
        thumbs = thumbs.filter(function (t) { return t !== thumb; });
        setSlide(Math.max(0, thumbs.indexOf(active)));
      }
      if (img.complete && img.naturalWidth === 0) drop();
      else img.addEventListener('error', drop, { once: true });
    });

    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        setSlide(currentIndex - 1);
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        setSlide(currentIndex + 1);
      });
    }
  });

  document.querySelectorAll('[data-details-btn]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const targetId = btn.getAttribute('data-details-target');
      const panel = document.getElementById(targetId);
      if (!panel) return;
      if (panel.hasAttribute('hidden')) {
        panel.removeAttribute('hidden');
      } else {
        panel.setAttribute('hidden', '');
      }
    });
  });

  const apartmentSelect = document.getElementById('contact-apartment');
  document.querySelectorAll('[data-book-btn]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const card = btn.closest('[data-apartment-card]');
      if (card && apartmentSelect) {
        const name = card.getAttribute('data-apartment-name');
        if (name) apartmentSelect.value = name;
      }
      const contactEl = document.getElementById('contact');
      if (contactEl) contactEl.scrollIntoView({ behavior: 'smooth' });
    });
  });

  const viewingForm = document.getElementById('viewing-form');
  const confirmation = document.getElementById('form-confirmation');
  if (viewingForm && confirmation) {
    viewingForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const name = document.getElementById('contact-name')?.value.trim() || '';
      const email = document.getElementById('contact-email')?.value.trim() || '';
      const room = document.getElementById('contact-apartment')?.value || 'Valfritt ledigt rum';
      const message = document.getElementById('contact-message')?.value.trim() || '';
      const subject = encodeURIComponent('Intresseanmälan Norbyvägen 13B: ' + room);
      const body = encodeURIComponent(
        'Namn: ' + name + '\n' +
        'E-post: ' + email + '\n' +
        'Önskat rum: ' + room + '\n\n' +
        message
      );
      confirmation.removeAttribute('hidden');
      window.location.href = 'mailto:christos@norbyvagen13b.se?subject=' + subject + '&body=' + body;
    });
    viewingForm.addEventListener('reset', function () {
      confirmation.setAttribute('hidden', '');
    });
  }
})();
