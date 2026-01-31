/**
 * Contact form: submit via Formspree (no backend, JavaScript only)
 */

(function () {
  var form = document.getElementById('contact-form');
  var messageEl = document.getElementById('form-message');
  if (!form || !messageEl) return;

  var formId = window.FORMSPREE_FORM_ID;
  if (!formId || formId.indexOf('your_') === 0) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      messageEl.textContent = 'Add your Formspree form ID in js/config.js to enable the form.';
      messageEl.className = 'form-message is-visible error';
    });
    return;
  }

  function showMessage(text, type) {
    messageEl.textContent = text;
    messageEl.className = 'form-message is-visible ' + (type === 'success' ? 'success' : 'error');
  }

  function hideMessage() {
    messageEl.textContent = '';
    messageEl.className = 'form-message';
  }

  /** Name: allow only letters and spaces (block typing and sanitize paste) */
  var nameInput = form.querySelector('[name="name"]');
  if (nameInput) {
    nameInput.addEventListener('keydown', function (e) {
      if (e.key.length === 1 && !/^[A-Za-z\s]$/.test(e.key)) e.preventDefault();
    });
    nameInput.addEventListener('paste', function (e) {
      e.preventDefault();
      var pasted = (e.clipboardData || window.clipboardData).getData('text');
      var start = this.selectionStart;
      var end = this.selectionEnd;
      var sanitized = pasted.replace(/[^A-Za-z\s]/g, '');
      this.value = this.value.slice(0, start) + sanitized + this.value.slice(end);
      this.setSelectionRange(start + sanitized.length, start + sanitized.length);
    });
    nameInput.addEventListener('input', function () {
      this.value = this.value.replace(/[^A-Za-z\s]/g, '');
    });
  }

  /** Phone number part: allow only digits */
  var phoneNumberInput = form.querySelector('[name="phone"]');
  if (phoneNumberInput) {
    phoneNumberInput.addEventListener('input', function () {
      this.value = this.value.replace(/\D/g, '');
    });
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    hideMessage();

    var nameEl = form.querySelector('[name="name"]');
    var phoneCodeSelect = form.querySelector('[name="phone_code"]');
    var phoneNumberEl = form.querySelector('[name="phone"]');
    var emailInput = form.querySelector('[name="email"]');
    var messageInput = form.querySelector('[name="message"]');
    if (!nameEl || !phoneNumberEl || !messageInput) return;

    var nameVal = nameEl.value.trim();
    if (!/^[A-Za-z\s]+$/.test(nameVal)) {
      showMessage('Name can only contain letters and spaces.', 'error');
      return;
    }
    if (!nameVal) {
      showMessage('Please fill in your name.', 'error');
      return;
    }

    var phoneNumberVal = phoneNumberEl.value.replace(/\D/g, '');
    if (!phoneNumberVal || phoneNumberVal.length < 8) {
      showMessage('Please enter a valid phone number (at least 8 digits).', 'error');
      return;
    }
    var phoneCode = phoneCodeSelect && phoneCodeSelect.value ? phoneCodeSelect.value : '+234';
    var fullPhone = phoneCode + phoneNumberVal;

    var formData = new FormData();
    formData.append('name', nameVal);
    formData.append('phone', fullPhone);
    formData.append('email', emailInput ? emailInput.value.trim() : '');
    formData.append('message', messageInput.value.trim());

    fetch('https://formspree.io/f/' + formId, {
      method: 'POST',
      body: formData,
      headers: { 'Accept': 'application/json' }
    })
      .then(function (res) {
        return res.json().then(function (data) {
          if (data.ok) {
            showMessage('Thank you. We have received your message and will get back to you soon.', 'success');
            form.reset();
          } else {
            showMessage(data.error || 'Something went wrong. Please try again.', 'error');
          }
        });
      })
      .catch(function () {
        showMessage('Unable to send. Please check your connection or try again later.', 'error');
      });
  });
})();
