document.addEventListener('DOMContentLoaded', function () {
  var nav = document.querySelector('.nav');
  if (nav) {
    var syncNavState = function () {
      nav.classList.toggle('is-scrolled', window.scrollY > 40);
    };
    syncNavState();
    window.addEventListener('scroll', syncNavState, { passive: true });
  }

  var burger = document.getElementById('burger');
  var mobileNav = document.getElementById('mobileNav');

  if (burger && mobileNav) {
    burger.addEventListener('click', function () {
      var isOpen = mobileNav.classList.toggle('is-open');
      burger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    mobileNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        mobileNav.classList.remove('is-open');
        burger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  var interestSelect = document.getElementById('interest');
  if (interestSelect) {
    var syncSelectState = function () {
      interestSelect.classList.toggle('has-value', interestSelect.value !== '');
    };
    interestSelect.addEventListener('change', syncSelectState);
    syncSelectState();
  }

  var form = document.getElementById('leadForm');
  var note = document.getElementById('formNote');

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      note.textContent = 'Спасибо! Я отвечу вам в течение дня.';
      note.style.color = 'var(--sand)';
      form.reset();
      syncSelectState();
    });
  }
});
