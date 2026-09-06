/* ==========================================================================
   Faux King Studio Solutions -- main.js
   ==========================================================================
   Small, dependency-free behaviors for the landing page:
   1. Mobile nav toggle
   2. Closing the mobile nav after a link is clicked
   3. Lightweight contact form validation (no backend wired up yet)
   4. Auto-updating footer year
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {
  initNavToggle();
  initIconGrid();
  initContactForm();
  setFooterYear();
});

/* --------------------------------------------------------------------------
   1 & 2. Mobile navigation
   -------------------------------------------------------------------------- */
function initNavToggle() {
  var toggle = document.getElementById('navToggle');
  var nav = document.getElementById('primaryNav');
  if (!toggle || !nav) return;

  toggle.addEventListener('click', function () {
    var isOpen = nav.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });

  // Close the mobile menu once a nav link is used
  nav.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      nav.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}

/* --------------------------------------------------------------------------
   2b. "No peeking" icon grid
   -------------------------------------------------------------------------- */
function initIconGrid() {
  var tiles = document.querySelectorAll('.icon-tile');
  if (!tiles.length) return;

  tiles.forEach(function (tile) {
    var note = tile.querySelector('.icon-tile-note');
    var hideTimer = null;

    tile.addEventListener('click', function () {
      // Restart the shake animation even on rapid repeat clicks
      tile.classList.remove('is-shaking');
      void tile.offsetWidth; // force reflow so the animation can replay
      tile.classList.add('is-shaking');

      if (note) {
        note.textContent = 'No peeking';
        note.classList.add('is-visible');

        clearTimeout(hideTimer);
        hideTimer = setTimeout(function () {
          note.classList.remove('is-visible');
        }, 2000);
      }
    });

    tile.addEventListener('animationend', function () {
      tile.classList.remove('is-shaking');
    });
  });
}

/* --------------------------------------------------------------------------
   3. Contact form
   -------------------------------------------------------------------------- */
function initContactForm() {
  var form = document.getElementById('contactForm');
  var note = document.getElementById('formNote');
  if (!form || !note) return;

  var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  form.addEventListener('submit', function (event) {
    event.preventDefault();

    var nameField = form.querySelector('#name');
    var emailField = form.querySelector('#email');

    [nameField, emailField].forEach(function (field) {
      field.setAttribute('data-touched', 'true');
    });

    var nameValid = nameField.value.trim().length > 0;
    var emailValid = emailPattern.test(emailField.value.trim());

    if (!nameValid || !emailValid) {
      note.textContent = 'Please enter your name and a valid email address.';
      note.setAttribute('data-state', 'error');
      return;
    }

    // NOTE: There is no backend wired up yet. When you're ready to actually
    // receive submissions, swap this block for a real request -- for
    // example, a fetch() call to a form service like Formspree, or your
    // own API endpoint -- using the values already validated above.
    note.textContent = "Thanks! This form isn't connected to anything yet, but your info looked good. Keep it coming!";
    note.setAttribute('data-state', 'success');
    form.reset();

    [nameField, emailField].forEach(function (field) {
      field.removeAttribute('data-touched');
    });
  });
}

/* --------------------------------------------------------------------------
   4. Footer year
   -------------------------------------------------------------------------- */
function setFooterYear() {
  var yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
}
