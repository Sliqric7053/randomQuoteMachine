const form = document.getElementById('form-container');
const quoteArea = document.getElementById('quote-area');
const generate = document.getElementById('generate-btn');
quoteArea.setAttribute('aria-live', 'polite');

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (generate.disabled) return;
  generate.disabled = true;
  quoteArea.textContent = 'Fetching a quote…';
  try {
    const response = await fetch('https://api.chucknorris.io/jokes/random');
    if (!response.ok) throw new Error('Quote service unavailable');
    const data = await response.json();
    if (typeof data.value !== 'string' || !data.value.trim()) throw new Error('No quote');
    quoteArea.textContent = data.value;
    const link = document.createElement('a');
    const share = new URL('https://twitter.com/intent/tweet');
    share.searchParams.set('text', data.value);
    link.href = share.toString();
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = 'Tweet this!';
    quoteArea.append(document.createElement('br'), link);
  } catch {
    quoteArea.textContent = 'Could not load a quote. Try again.';
  } finally {
    generate.disabled = false;
  }
});
