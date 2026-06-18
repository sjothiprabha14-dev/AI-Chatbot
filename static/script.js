const chatBox = document.getElementById("chat-box");
const userInput = document.getElementById("user-input");

function appendMessage(text, sender) {
  const msg = document.createElement("div");
  msg.classList.add("message", sender === "user" ? "user-message" : "bot-message");
  msg.textContent = text;
  chatBox.appendChild(msg);
  chatBox.scrollTop = chatBox.scrollHeight;
}

async function sendMessage() {
  const message = userInput.value.trim();
  if (!message) return;

  appendMessage(message, "user");
  userInput.value = "";

  const typing = document.createElement("div");
  typing.classList.add("message", "bot-message", "typing");
  typing.textContent = "Typing...";
  chatBox.appendChild(typing);
  chatBox.scrollTop = chatBox.scrollHeight;

  try {
    const res = await fetch("/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message })
    });

    const data = await res.json();
    typing.remove();
    appendMessage(data.response, "bot");

  } catch (err) {
    typing.remove();
    appendMessage("Error: Could not reach server.", "bot");
  }
}

async function resetChat() {
  await fetch("/reset", { method: "POST" });
  chatBox.innerHTML = `<div class="message bot-message">Chat cleared! How can I help?</div>`;
}