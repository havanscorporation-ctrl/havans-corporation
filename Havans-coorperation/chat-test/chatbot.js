document.addEventListener("DOMContentLoaded", () => {

  const chatCollapsed = document.getElementById('chat-collapsed');
  const chatWidget = document.getElementById('chat-widget');
  const chatCloseBtn = document.getElementById('chat-close-btn');
  const chatMessages = document.getElementById('chat-messages');
  const chatForm = document.getElementById('chat-form');
  const chatInput = document.getElementById('chat-input');
  const loadingSpinner = document.getElementById('loading-spinner');

  chatCollapsed.addEventListener('click', () => {
    chatCollapsed.style.display = 'none';
    chatWidget.style.display = 'flex';
    chatInput.focus();
  });

  chatCloseBtn.addEventListener('click', () => {
    chatWidget.style.display = 'none';
    chatCollapsed.style.display = 'flex';
  });

  function addMessage(text, sender) {
    const msg = document.createElement('div');
    msg.classList.add('message', sender);
    msg.textContent = text;
    chatMessages.appendChild(msg);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  async function getAIResponse(message) {
    loadingSpinner.style.display = 'inline-block';
    try {
      const response = await fetch('https://daizy-iu90.onrender.com/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message })
      });

      loadingSpinner.style.display = 'none';
      const data = await response.json();
      return data.reply || "No response";

    } catch {
      loadingSpinner.style.display = 'none';
      return "Connection error.";
    }
  }

  chatForm.addEventListener('submit', async e => {
    e.preventDefault();
    const userMessage = chatInput.value.trim();
    if (!userMessage) return;

    addMessage(userMessage, 'user');
    chatInput.value = '';

    const reply = await getAIResponse(userMessage);
    addMessage(reply, 'bot');
  });

});
