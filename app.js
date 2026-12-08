const status = document.querySelector('#status');
let toastTimer;
function announce(message) {
  clearTimeout(toastTimer);
  status.textContent = message;
  status.classList.add('visible');
  toastTimer = setTimeout(() => status.classList.remove('visible'), 5500);
}
document.querySelector('#save').addEventListener('click', () => {
  announce('Open the contact file to save my name and social links. Phone and email are private.');
});
document.querySelector('#share-button').addEventListener('click', async () => {
  const url = new URL('.', location.href).href;
  if (navigator.share) {
    try {
      await navigator.share({ title: 'Arav Arora', text: 'I like to make stuff. Let’s connect.', url });
      return;
    } catch (error) {
      if (error.name === 'AbortError') return;
    }
  }
  try {
    await navigator.clipboard.writeText(url);
    announce('Card link copied.');
  } catch {
    const input = document.querySelector('#share-url');
    input.value = url;
    document.querySelector('#share-dialog').showModal();
    input.select();
  }
});
