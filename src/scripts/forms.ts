// Sends every form marked data-form, and shows the result in its .status line.
document.querySelectorAll<HTMLFormElement>('[data-form]').forEach((form) => {
  const status = form.querySelector<HTMLElement>('.status')!;
  const button = form.querySelector<HTMLButtonElement>('[type="submit"]')!;
  const thank = () => { form.reset(); status.textContent = 'Thanks for submitting!'; };

  // The browser checks the fields first, so this only runs when they are filled in correctly.
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (button.disabled) return;
    const entry = new FormData(form);
    if (entry.get('bot-field')) return thank();
    entry.set('form', form.getAttribute('name')!); // tells the contact form and the brand audit apart
    status.textContent = 'Sending…';
    button.disabled = true;
    try {
      const endpoint = form.getAttribute('action');
      if (!endpoint) throw new Error('No sending service is set up yet: see contact.formEndpoint in data/site.ts');
      const reply = await fetch(endpoint, { method: 'POST', headers: { Accept: 'application/json' }, body: new URLSearchParams(entry as unknown as Record<string, string>) });
      if (!reply.ok) throw new Error(`The form service answered ${reply.status}`);
      thank();
    } catch (error) {
      console.warn(error);
      const link = Object.assign(document.createElement('a'), { href: `mailto:${form.dataset.email}`, textContent: form.dataset.email });
      status.replaceChildren('Sorry, your message wasn’t sent. Please email us at ', link, '.');
    } finally {
      button.disabled = false;
    }
  });
});
