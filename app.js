function addMsg(role, text) {
  const chat = document.getElementById('chat');
  const div = document.createElement('div');
  div.textContent = (role === 'user' ? "You: " : "Bot: ") + text;
  chat.appendChild(div);
}

function ask() {
  const q = document.getElementById('question').value.trim();
  if (!q) return;
  addMsg('user', q);
  const a = answerFromRules(q) || "I don’t know that yet. Try asking about Clash Royale, Fortnite, Minecraft, GTA, Valorant, LoL, etc.";
  addMsg('bot', a);
}
