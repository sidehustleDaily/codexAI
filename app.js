document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contact-form');

  if (!form) {
    return;
  }

  const fields = {
    fullName: {
      input: document.getElementById('fullName'),
      error: document.getElementById('fullName-error'),
      validate: (value) => {
        if (!value.trim()) {
          return 'Please enter your full name.';
        }

        if (value.trim().length < 3) {
          return 'Name should be at least 3 characters long.';
        }

        return '';
      },
    },
    email: {
      input: document.getElementById('email'),
      error: document.getElementById('email-error'),
      validate: (value) => {
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

        if (!value.trim()) {
          return 'Please enter your email address.';
        }

        if (!emailPattern.test(value.trim())) {
          return 'Please provide a valid email address.';
        }

        return '';
      },
    },
    password: {
      input: document.getElementById('password'),
      error: document.getElementById('password-error'),
      validate: (value) => {
        if (!value) {
          return 'Please enter a password.';
        }

        if (value.length < 8) {
          return 'Password must be at least 8 characters.';
        }

        if (!/[A-Z]/.test(value) || !/[a-z]/.test(value) || !/\d/.test(value)) {
          return 'Use uppercase, lowercase, and at least one number.';
        }

        return '';
      },
    },
    message: {
      input: document.getElementById('message'),
      error: document.getElementById('message-error'),
      validate: (value) => {
        if (!value.trim()) {
          return 'Please enter a short message.';
        }

        if (value.trim().length < 10) {
          return 'Message should be at least 10 characters.';
        }

        return '';
      },
    },
  };

  const formStatus = document.getElementById('form-status');

  const setFieldError = (field, message) => {
    field.error.textContent = message;
    field.input.classList.toggle('invalid', Boolean(message));
    field.input.setAttribute('aria-invalid', message ? 'true' : 'false');
  };

  const validateField = (fieldKey) => {
    const field = fields[fieldKey];
    const message = field.validate(field.input.value);
    setFieldError(field, message);

    return !message;
  };

  Object.keys(fields).forEach((fieldKey) => {
    const { input } = fields[fieldKey];

    input.addEventListener('blur', () => {
      validateField(fieldKey);
    });

    input.addEventListener('input', () => {
      if (input.classList.contains('invalid')) {
        validateField(fieldKey);
      }
    });
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const allValid = Object.keys(fields).every((fieldKey) => validateField(fieldKey));

    if (!allValid) {
      formStatus.textContent = 'Please fix the highlighted errors and submit again.';
      formStatus.className = 'error';
      return;
    }

    formStatus.textContent = 'Form submitted successfully. (Demo mode: no backend connected)';
    formStatus.className = 'success';
    form.reset();

    Object.keys(fields).forEach((fieldKey) => {
      setFieldError(fields[fieldKey], '');
    });
  });
});
