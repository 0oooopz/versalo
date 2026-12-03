window.dataLayer = window.dataLayer || [];

(() => {
      const form = document.getElementById('signup-form');
      const nameInput = document.getElementById('name');
      const emailInput = document.getElementById('email');
      const success = document.getElementById('success-message');
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

      function setError(input, message) {
        const error = document.getElementById(`${input.id}-error`);
        error.textContent = message;
        input.setAttribute('aria-invalid', message ? 'true' : 'false');
      }

      nameInput.addEventListener('input', () => setError(nameInput, nameInput.value.trim() ? '' : 'Please enter your name.'));
      emailInput.addEventListener('input', () => setError(emailInput, emailPattern.test(emailInput.value.trim()) ? '' : 'Enter a valid email address.'));

      form.addEventListener('submit', (event) => {
        event.preventDefault();
        const nameValid = nameInput.value.trim().length > 0;
        const emailValid = emailPattern.test(emailInput.value.trim());
        setError(nameInput, nameValid ? '' : 'Please enter your name.');
        setError(emailInput, emailValid ? '' : 'Enter a valid email address.');
        if (!nameValid || !emailValid) {
          success.classList.remove('show');
          (nameValid ? emailInput : nameInput).focus();
          return;
        }
        window.dataLayer.push({event: "generate_lead", plan: "starter"});
        success.classList.add('show');
        form.querySelector('button[type="submit"]').textContent = 'You’re on the list ✓';
        form.querySelector('button[type="submit"]').disabled = true;
      });
      document.getElementById('year').textContent = new Date().getFullYear();
    })();
