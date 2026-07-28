// Dynamic interactivity for Nexus Academy Landing Page
document.addEventListener('DOMContentLoaded', () => {
  const leadForm = document.getElementById('lead-form');
  const emailInput = document.getElementById('email-input');
  const toastNotification = document.getElementById('toast-notification');

  if (leadForm) {
    leadForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const emailValue = emailInput.value.trim();
      if (!emailValue) {
        showToast('Por favor, ingresa un correo electrónico válido.', true);
        return;
      }

      // Simulate lead registration success
      showToast('🚀 ¡Gracias por unirte! Te notificaremos de inmediato en el lanzamiento oficial con tu 50% de descuento.', false);
      emailInput.value = '';
    });
  }

  function showToast(message, isError) {
    if (!toastNotification) return;
    
    toastNotification.textContent = message;
    toastNotification.style.display = 'block';
    
    if (isError) {
      toastNotification.style.background = 'rgba(239, 68, 68, 0.15)';
      toastNotification.style.borderColor = 'rgba(239, 68, 68, 0.4)';
      toastNotification.style.color = '#f87171';
    } else {
      toastNotification.style.background = 'rgba(16, 185, 129, 0.15)';
      toastNotification.style.borderColor = 'rgba(16, 185, 129, 0.4)';
      toastNotification.style.color = '#34d399';
    }

    setTimeout(() => {
      toastNotification.style.display = 'none';
    }, 6000);
  }
});
