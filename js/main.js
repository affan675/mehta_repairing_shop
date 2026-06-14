// js/main.js

// Set minimum date on all date inputs to today
function disablePastDates() {
  const today = new Date().toISOString().split('T')[0];
  const dateInputs = document.querySelectorAll('input[type="date"]');
  dateInputs.forEach(input => {
    if (!input.min) input.min = today;
  });
}

// Block Sundays on date inputs
function disableSundays() {
  const dateInputs = document.querySelectorAll('input[type="date"]');
  dateInputs.forEach(input => {
    input.addEventListener('change', function() {
      const selected = new Date(this.value);
      if (selected.getDay() === 0) { // Sunday
        const msg = document.getElementById('sunday-msg');
        if (msg) msg.style.display = 'block';
        this.value = '';
      } else {
        const msg = document.getElementById('sunday-msg');
        if (msg) msg.style.display = 'none';
      }
    });
    // also block if today is Sunday (min won't help)
    input.addEventListener('input', function() {
      const selected = new Date(this.value);
      if (selected.getDay() === 0) {
        alert("Shop is closed on Sundays. Please choose a different date.");
        this.value = '';
      }
    });
  });
}

// Floating WhatsApp button visibility (optional)
function initFloatingWhatsApp() {
  const floatBtn = document.querySelector('.whatsapp-float');
  if (!floatBtn) return;
  // Could add hide/show on scroll, but keep it always visible for now
}

// Run on all pages
document.addEventListener('DOMContentLoaded', () => {
  disablePastDates();
  disableSundays();
  initFloatingWhatsApp();
});



function updateShopStatus() {
  const badge = document.getElementById('shop-status-badge');
  if (!badge) return;

  const now = new Date();
  const day = now.getDay();           // 0 = Sunday, 1 = Monday ... 6 = Saturday
  const hour = now.getHours();
  const minute = now.getMinutes();
  const currentTime = hour * 60 + minute;

  // Shop hours: Mon(1)-Sat(6), 10:00 AM (600 min) to 8:00 PM (1200 min)
  const isOpenDay = day >= 1 && day <= 6;
  const isOpenTime = currentTime >= 600 && currentTime < 1200;

  if (isOpenDay && isOpenTime) {
    badge.textContent = '🟢 Open Now';
    badge.className = 'status-badge open';
  } else {
    badge.textContent = '🔴 Closed';
    badge.className = 'status-badge closed';
  }
}

// Call once on page load
document.addEventListener('DOMContentLoaded', updateShopStatus);
// Update every minute so it stays accurate
setInterval(updateShopStatus, 60000);