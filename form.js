// This file runs the enquiry form on contact.html. The rest of that page works without it.

const form = document.getElementById('enquiry-form');
const button = form.querySelector('button');
const success = document.getElementById('form-success');
const fail = document.getElementById('form-fail');

// We show our own error messages, so turn off the browser's.
form.noValidate = true;

// Each check returns an error message, or '' if the answer is fine.
const checks = {
  name: (value) => (value.trim() ? '' : 'Enter your name.'),
  phone: (value) => {
    const digits = value.replace(/\D/g, ''); // keep numbers only
    return digits.length >= 8 && digits.length <= 15 ? '' : 'Enter a phone number, with the area code if it has one.';
  },
  trade: (value) => (value.trim() ? '' : 'Enter your type of business, such as plumber or cafe.'),
  message: (value) => (value.trim() ? '' : 'Tell us a little about what you need.'),
};

function check(id) {
  const field = document.getElementById(id);
  const message = checks[id](field.value);
  document.getElementById(id + '-error').textContent = message;
  field.setAttribute('aria-invalid', message ? 'true' : 'false');
  return message === '';
}

// Clear an error as soon as the person fixes it.
for (const id in checks) {
  document.getElementById(id).addEventListener('input', () => {
    if (document.getElementById(id + '-error').textContent) check(id);
  });
}

form.addEventListener('submit', async (event) => {
  event.preventDefault(); // stay on this page
  success.hidden = true;
  fail.hidden = true;

  // Stop at the first field with a problem.
  const problems = Object.keys(checks).filter((id) => !check(id));
  if (problems.length > 0) {
    document.getElementById(problems[0]).focus();
    return;
  }

  button.disabled = true;
  button.textContent = 'Sending…';

  // Give up after 20 seconds if the phone signal is bad.
  const timer = new AbortController();
  const timeout = setTimeout(() => timer.abort(), 20000);

  try {
    const response = await fetch(form.action, {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: new FormData(form),
      signal: timer.signal,
    });
    const answer = await response.json();
    if (!response.ok || !answer.success) throw new Error('Web3Forms did not accept the enquiry');

    // We only get here if Web3Forms says it really sent.
    success.hidden = false;
    form.reset();
  } catch (error) {
    // Show the phone number. What they typed stays in the form.
    fail.hidden = false;
  } finally {
    clearTimeout(timeout);
    button.disabled = false;
    button.textContent = 'Send enquiry';
  }
});
