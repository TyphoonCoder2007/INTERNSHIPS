/* ============================================
   IDR — Institute of Digital Risk
   script.js — Interactions & Animations
   Production-audited build
   ============================================ */

(function () {
  'use strict';

  // ============================================
  // 0. Utility: Debounce
  // ============================================
  function debounce(fn, delay) {
    let timer;
    return function () {
      const args = arguments;
      const ctx = this;
      clearTimeout(timer);
      timer = setTimeout(function () {
        fn.apply(ctx, args);
      }, delay);
    };
  }

  // ============================================
  // 0b. Safe element getter
  // ============================================
  function $(id) {
    return document.getElementById(id);
  }

  // ============================================
  // Init on DOMContentLoaded
  // ============================================
  document.addEventListener('DOMContentLoaded', function () {
    // ---- Cache DOM elements with null safety ----
    var navbar       = $('navbar');
    var hamburger    = $('hamburger');
    var navLinks     = $('navLinks');
    var contactForm  = $('contactForm');
    var formSuccess  = $('formSuccess');
    var formError    = $('formError');
    var registerBtn  = $('registerBtn');
    var themeToggle  = $('themeToggle');
    var scrollProgress = $('scrollProgress');
    var pageLoader   = $('pageLoader');
    var submitBtn    = $('submitBtn');

    // ============================================
    // 1. Page Loader
    // ============================================
    function hideLoader() {
      if (!pageLoader) return;
      if (pageLoader.classList.contains('loaded')) return;
      pageLoader.classList.add('loaded');
      pageLoader.setAttribute('aria-hidden', 'true');
      setTimeout(function () {
        pageLoader.style.display = 'none';
      }, 600);
    }

    window.addEventListener('load', function () {
      setTimeout(hideLoader, 500);
    });

    // Fallback: hide loader after 3s
    setTimeout(hideLoader, 3000);

    // ============================================
    // 2. Dark Mode Toggle
    // ============================================
    function getStoredTheme() {
      try {
        return localStorage.getItem('idr-theme');
      } catch (e) {
        return null;
      }
    }

    function setTheme(theme) {
      document.documentElement.setAttribute('data-theme', theme);
      try {
        localStorage.setItem('idr-theme', theme);
      } catch (e) {
        // localStorage may be unavailable in private browsing
      }
    }

    // Initialize theme
    var storedTheme = getStoredTheme();
    if (storedTheme) {
      setTheme(storedTheme);
    } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setTheme('dark');
    }

    if (themeToggle) {
      themeToggle.addEventListener('click', function () {
        var current = document.documentElement.getAttribute('data-theme');
        setTheme(current === 'dark' ? 'light' : 'dark');
      });
    }

    // ============================================
    // 3. Scroll Progress Bar
    // ============================================
    function updateScrollProgress() {
      if (!scrollProgress) return;
      var scrollTop = window.scrollY;
      var docHeight = document.documentElement.scrollHeight - window.innerHeight;
      var progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      scrollProgress.style.width = progress + '%';
    }

    // ============================================
    // 4. Sticky Navbar
    // ============================================
    function handleNavbar() {
      if (!navbar) return;
      navbar.classList.toggle('scrolled', window.scrollY > 50);
    }

    // ============================================
    // 5. Active Nav Highlight
    // ============================================
    var sections = document.querySelectorAll('main section[id]');
    var navLinkItems = navLinks ? navLinks.querySelectorAll('a[href^="#"]') : [];

    function highlightNav() {
      if (!navbar || !navLinks || sections.length === 0) return;
      var scrollY = window.scrollY + navbar.offsetHeight + 100;
      var activeId = '';

      for (var i = sections.length - 1; i >= 0; i--) {
        var section = sections[i];
        if (scrollY >= section.offsetTop) {
          activeId = section.getAttribute('id');
          break;
        }
      }

      for (var j = 0; j < navLinkItems.length; j++) {
        var link = navLinkItems[j];
        var href = link.getAttribute('href');
        if (href === '#' + activeId) {
          link.classList.add('active');
        } else {
          link.classList.remove('active');
        }
      }
    }

    // ============================================
    // Combined Scroll Handler
    // ============================================
    var ticking = false;

    function onScrollRAF() {
      updateScrollProgress();
      handleNavbar();
      highlightNav();
      ticking = false;
    }

    function onScroll() {
      if (!ticking) {
        requestAnimationFrame(onScrollRAF);
        ticking = true;
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScrollRAF(); // Initial call

    // ============================================
    // 6. Mobile Hamburger Toggle
    // ============================================
    if (hamburger && navLinks) {
      hamburger.addEventListener('click', function () {
        var isOpen = hamburger.classList.toggle('active');
        navLinks.classList.toggle('open');
        hamburger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        hamburger.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
        document.body.style.overflow = isOpen ? 'hidden' : '';
      });

      var allNavLinks = navLinks.querySelectorAll('a');
      for (var k = 0; k < allNavLinks.length; k++) {
        allNavLinks[k].addEventListener('click', function () {
          hamburger.classList.remove('active');
          navLinks.classList.remove('open');
          hamburger.setAttribute('aria-expanded', 'false');
          hamburger.setAttribute('aria-label', 'Open navigation menu');
          document.body.style.overflow = '';
        });
      }
    }

    // ============================================
    // 7. Smooth Scroll for Anchor Links
    // ============================================
    var anchors = document.querySelectorAll('a[href^="#"]');
    for (var m = 0; m < anchors.length; m++) {
      anchors[m].addEventListener('click', function (e) {
        var targetId = this.getAttribute('href');
        if (targetId === '#') return;

        var targetEl = document.querySelector(targetId);
        if (targetEl) {
          e.preventDefault();
          var navHeight = navbar ? navbar.offsetHeight : 0;
          var targetPosition = targetEl.getBoundingClientRect().top + window.scrollY - navHeight;
          window.scrollTo({ top: targetPosition, behavior: 'smooth' });
        }
      });
    }

    // ============================================
    // 8. Intersection Observer — Fade-in on Scroll
    // ============================================
    var fadeElements = document.querySelectorAll('.fade-in, .fade-in-left, .fade-in-right');

    if ('IntersectionObserver' in window && fadeElements.length > 0) {
      var fadeObserver = new IntersectionObserver(
        function (entries) {
          for (var i = 0; i < entries.length; i++) {
            if (entries[i].isIntersecting) {
              entries[i].target.classList.add('visible');
              fadeObserver.unobserve(entries[i].target);
            }
          }
        },
        { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
      );

      for (var n = 0; n < fadeElements.length; n++) {
        fadeObserver.observe(fadeElements[n]);
      }
    } else {
      for (var p = 0; p < fadeElements.length; p++) {
        fadeElements[p].classList.add('visible');
      }
    }

    // ============================================
    // 9. Animated Statistics Counter
    // ============================================
    var statNumbers = document.querySelectorAll('.stat-number[data-count]');

    function animateCounter(el) {
      var target = parseInt(el.getAttribute('data-count'), 10);
      var suffix = el.getAttribute('data-suffix') || '';
      if (isNaN(target)) return;

      var duration = 2000;
      var start = -1;

      function easeOutQuart(t) {
        return 1 - Math.pow(1 - t, 4);
      }

      function update(now) {
        if (start === -1) start = now;
        var elapsed = now - start;
        var progress = Math.min(elapsed / duration, 1);
        var current = Math.round(easeOutQuart(progress) * target);

        el.textContent = current + suffix;

        if (progress < 1) {
          requestAnimationFrame(update);
        }
      }

      requestAnimationFrame(update);
    }

    if ('IntersectionObserver' in window && statNumbers.length > 0) {
      var counterObserver = new IntersectionObserver(
        function (entries) {
          for (var i = 0; i < entries.length; i++) {
            if (entries[i].isIntersecting) {
              animateCounter(entries[i].target);
              counterObserver.unobserve(entries[i].target);
            }
          }
        },
        { threshold: 0.5 }
      );

      for (var q = 0; q < statNumbers.length; q++) {
        counterObserver.observe(statNumbers[q]);
      }
    }

    // ============================================
    // 10. Pipeline Step Highlight on Scroll
    // ============================================
    var pipelineSteps = document.querySelectorAll('.pipeline-step');

    if ('IntersectionObserver' in window && pipelineSteps.length > 0) {
      var pipelineObserver = new IntersectionObserver(
        function (entries) {
          for (var i = 0; i < entries.length; i++) {
            if (entries[i].isIntersecting) {
              entries[i].target.classList.add('active');
            }
          }
        },
        { threshold: 0.5 }
      );

      for (var r = 0; r < pipelineSteps.length; r++) {
        pipelineObserver.observe(pipelineSteps[r]);
      }
    }

    // ============================================
    // 11. Parallax Effect (Hero) — rAF-based
    // ============================================
    var heroDecoration = document.querySelector('.hero-decoration');
    var prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (heroDecoration && !prefersReducedMotion) {
      var parallaxTicking = false;

      function updateParallax() {
        var scrollY = window.scrollY;
        if (scrollY < window.innerHeight) {
          var offset = scrollY * 0.15;
          heroDecoration.style.transform = 'translateY(calc(-50% + ' + offset + 'px))';
        }
        parallaxTicking = false;
      }

      window.addEventListener('scroll', function () {
        if (!parallaxTicking) {
          requestAnimationFrame(updateParallax);
          parallaxTicking = true;
        }
      }, { passive: true });
    }

    // ============================================
    // 12. Contact Form — Real Submission (Formspree)
    // ============================================
    function validateEmail(email) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    function showFieldError(input, message) {
      if (!input) return;
      input.style.borderColor = '#ef4444';
      var parent = input.parentElement;
      var existing = parent.querySelector('.field-error');
      if (existing) existing.remove();

      var errorEl = document.createElement('span');
      errorEl.className = 'field-error';
      errorEl.textContent = message;
      errorEl.setAttribute('role', 'alert');
      errorEl.id = input.id + '-error';
      input.setAttribute('aria-describedby', errorEl.id);
      input.setAttribute('aria-invalid', 'true');
      parent.appendChild(errorEl);
    }

    function clearFieldError(input) {
      if (!input) return;
      input.style.borderColor = '';
      input.removeAttribute('aria-invalid');
      input.removeAttribute('aria-describedby');
      var parent = input.parentElement;
      var existing = parent.querySelector('.field-error');
      if (existing) existing.remove();
    }

    var submitBtnDefaultHTML = submitBtn ? submitBtn.innerHTML : '';

    if (contactForm) {
      contactForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var isValid = true;

        var nameInput = $('contact-name');
        var emailInput = $('contact-email');
        var messageInput = $('contact-message');

        [nameInput, emailInput, messageInput].forEach(clearFieldError);
        if (formSuccess) formSuccess.classList.remove('show');
        if (formError) formError.classList.remove('show');

        if (nameInput && !nameInput.value.trim()) {
          showFieldError(nameInput, 'Please enter your name');
          isValid = false;
        }
        if (emailInput && !emailInput.value.trim()) {
          showFieldError(emailInput, 'Please enter your email');
          isValid = false;
        } else if (emailInput && !validateEmail(emailInput.value.trim())) {
          showFieldError(emailInput, 'Please enter a valid email address');
          isValid = false;
        }
        if (messageInput && !messageInput.value.trim()) {
          showFieldError(messageInput, 'Please enter a message');
          isValid = false;
        }

        if (!isValid) return;

        // Loading state
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = 'Sending…';
        }

        var formData = new FormData(contactForm);

        fetch(contactForm.action, {
          method: 'POST',
          body: formData,
          headers: { 'Accept': 'application/json' }
        }).then(function (response) {
          if (response.ok) {
            if (formSuccess) formSuccess.classList.add('show');
            contactForm.reset();
            setTimeout(function () {
              if (formSuccess) formSuccess.classList.remove('show');
            }, 6000);
          } else {
            if (formError) formError.classList.add('show');
            setTimeout(function () {
              if (formError) formError.classList.remove('show');
            }, 6000);
          }
        }).catch(function () {
          if (formError) formError.classList.add('show');
          setTimeout(function () {
            if (formError) formError.classList.remove('show');
          }, 6000);
        }).finally(function () {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = submitBtnDefaultHTML;
          }
        });
      });

      // Live validation: clear errors on input
      var formInputs = contactForm.querySelectorAll('input, textarea');
      for (var s = 0; s < formInputs.length; s++) {
        formInputs[s].addEventListener('input', function () {
          clearFieldError(this);
        });
      }
    }

    // Register Interest — focus name field
    if (registerBtn) {
      registerBtn.addEventListener('click', function () {
        var nameField = $('contact-name');
        if (nameField) nameField.focus();
      });
    }

    // ============================================
    // 13. Keyboard Accessibility
    // ============================================
    var focusableCards = document.querySelectorAll(
      '.community-tag[tabindex], .service-card[tabindex], .pipeline-step[tabindex], .program-card[tabindex]'
    );

    for (var t = 0; t < focusableCards.length; t++) {
      focusableCards[t].addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          this.click();
        }
      });
    }

    // ============================================
    // 14. Expandable Content Toggles
    // ============================================
    var expandToggles = document.querySelectorAll('.expand-toggle');

    for (var u = 0; u < expandToggles.length; u++) {
      expandToggles[u].addEventListener('click', function () {
        var card = this.closest('.program-card, .insight-card, .service-card');
        if (!card) return;

        var isExpanded = card.classList.toggle('expanded');
        this.setAttribute('aria-expanded', isExpanded ? 'true' : 'false');

        // Determine button text label (without the SVG)
        var svgEl = this.querySelector('svg');
        var currentText = this.textContent.trim();
        var newText;

        if (isExpanded) {
          newText = currentText.indexOf('Learn') !== -1 ? 'Show Less' : 'Read Less';
        } else {
          newText = currentText.indexOf('Show') !== -1 ? 'Learn More' : 'Read More';
        }

        // Preserve SVG if present
        if (svgEl) {
          this.textContent = newText + ' ';
          this.appendChild(svgEl);
        } else {
          this.textContent = newText;
        }
      });
    }

    // ============================================
    // 15. Escape key closes mobile nav
    // ============================================
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && hamburger && navLinks) {
        if (navLinks.classList.contains('open')) {
          hamburger.classList.remove('active');
          navLinks.classList.remove('open');
          hamburger.setAttribute('aria-expanded', 'false');
          hamburger.setAttribute('aria-label', 'Open navigation menu');
          document.body.style.overflow = '';
          hamburger.focus();
        }
      }
    });
  });
})();
