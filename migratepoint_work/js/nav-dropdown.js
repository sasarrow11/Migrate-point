// =====================
// UNIFIED DROPDOWN (mouse + touch safe)
// =====================
// Opens on mouseenter (desktop), toggles on click/touch
// Dropdown stays open while cursor/finger is inside it
// Closes when clicking outside

function initDropdowns() {
  const items = document.querySelectorAll('.dropdown-parent');

  items.forEach(item => {
    const toggle = item.querySelector('.dropdown-toggle');
    const dropdown = item.querySelector('.nav-dropdown');
    if (!toggle || !dropdown) return;

    let closeTimer = null;

    function openDropdown() {
      clearTimeout(closeTimer);
      // Close others
      items.forEach(other => { if (other !== item) other.classList.remove('dropdown-open'); });
      item.classList.add('dropdown-open');
    }

    function closeDropdown() {
      closeTimer = setTimeout(() => item.classList.remove('dropdown-open'), 120);
    }

    function toggleDropdown(e) {
      e.preventDefault();
      e.stopPropagation();
      const isOpen = item.classList.contains('dropdown-open');
      // Close all
      items.forEach(other => other.classList.remove('dropdown-open'));
      if (!isOpen) {
        item.classList.add('dropdown-open');
      }
    }

    // Desktop: hover behaviour
    item.addEventListener('mouseenter', openDropdown);
    item.addEventListener('mouseleave', closeDropdown);
    dropdown.addEventListener('mouseenter', () => clearTimeout(closeTimer));
    dropdown.addEventListener('mouseleave', closeDropdown);

    // Touch / click: toggle
    toggle.addEventListener('click', toggleDropdown);
    toggle.addEventListener('touchend', (e) => {
      e.preventDefault();
      toggleDropdown(e);
    });
  });

  // Close when clicking/tapping outside
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.dropdown-parent')) {
      document.querySelectorAll('.dropdown-parent').forEach(p => p.classList.remove('dropdown-open'));
    }
  });
  document.addEventListener('touchend', (e) => {
    if (!e.target.closest('.dropdown-parent')) {
      document.querySelectorAll('.dropdown-parent').forEach(p => p.classList.remove('dropdown-open'));
    }
  });
}

// Mobile accordion
function initMobileAccordion() {
  document.querySelectorAll('.mobile-nav-toggle').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const group = btn.closest('.mobile-nav-group');
      const sub = group.querySelector('.mobile-nav-sub');
      const isOpen = group.classList.contains('open');
      document.querySelectorAll('.mobile-nav-group').forEach(g => {
        g.classList.remove('open');
        const s = g.querySelector('.mobile-nav-sub');
        if (s) s.style.maxHeight = null;
      });
      if (!isOpen) {
        group.classList.add('open');
        if (sub) sub.style.maxHeight = sub.scrollHeight + 'px';
      }
    });
  });
}
