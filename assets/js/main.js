document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('notifyForm');
  const emailInput = document.getElementById('notifyEmail');
  const feedback = document.getElementById('notifyFeedback');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = emailInput.value.trim();
      if (!email) return;

      // Save locally & show immediate confirmation
      try {
        const saved = JSON.parse(localStorage.getItem('bcbf_waitlist') || '[]');
        if (!saved.includes(email)) {
          saved.push(email);
          localStorage.setItem('bcbf_waitlist', JSON.stringify(saved));
        }
      } catch (err) {
        // Ignore storage restrictions
      }

      feedback.textContent = `✓ SEI DENTRO! TI AVVISEREMO SU ${email.toUpperCase()} APPENA APRIAMO LE PORTE.`;
      feedback.classList.add('visible');
      emailInput.value = '';
    });
  }
});
