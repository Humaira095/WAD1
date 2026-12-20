// document.addEventListener("DOMContentLoaded", function () {
//   const chatToggle = document.getElementById("chatToggle");
//   const chatWindow = document.getElementById("chatWindow");
//   const chatClose = document.getElementById("chatClose");
//   const chatMessages = document.getElementById("chatMessages");
//   const chatForm = document.getElementById("chatForm");
//   const chatInput = document.getElementById("chatInput");
//   const sendButton = document.getElementById("sendButton");
//   const modelSelect = document.getElementById("modelSelect");
//   if (!chatToggle || !chatWindow || !chatForm) return;

//   let lastPrompt = "";

//   // Add quick-action bar + status line once inside chatWindow
//   const toolbar = document.createElement("div");
//   toolbar.className = "chat-toolbar";
//   toolbar.innerHTML = `
//     <span id="aiStatus" class="ai-status">Checking...</span>
//     <div class="ai-actions">
//       <button type="button" id="aiRetryBtn" class="ai-mini-btn" hidden>Retry</button>
//       <button type="button" id="aiClearBtn" class="ai-mini-btn">Clear</button>
//     </div>
//   `;

//   const chips = document.createElement("div");
//   chips.className = "chat-chips";
//   [
//     "Explain Hemoglobin",
//     "What is HbA1c?",
//     "Questions for my doctor"
//   ].forEach((label) => {
//     const btn = document.createElement("button");
//     btn.type = "button";
//     btn.className = "chip-btn";
//     btn.textContent = label;
//     btn.addEventListener("click", () => {
//       chatInput.value = label;
//       chatForm.requestSubmit();
//     });
//     chips.appendChild(btn);
//   });

//   chatWindow.insertBefore(toolbar, chatMessages);
//   chatWindow.insertBefore(chips, chatForm);

//   const statusEl = document.getElementById("aiStatus");
//   const retryBtn = document.getElementById("aiRetryBtn");
//   const clearBtn = document.getElementById("aiClearBtn");

//   function setStatus(text, ok) {
//     statusEl.textContent = text;
//     statusEl.style.color = ok ? "#0f766e" : "#b91c1c";
//   }

//   fetch("/api/health")
//     .then((r) => r.json())
//     .then((h) => setStatus(h.mongoConnected ? "DB + AI Ready" : "DB Disconnected", Boolean(h.mongoConnected)))
//     .catch(() => setStatus("Server Offline", false));

//   chatToggle.addEventListener("click", () => {
//     const open = chatWindow.hasAttribute("hidden");
//     if (open) { chatWindow.removeAttribute("hidden"); chatInput.focus(); }
//     else { chatWindow.setAttribute("hidden", ""); }
//   });
//   if (chatClose) chatClose.addEventListener("click", () => chatWindow.setAttribute("hidden", ""));

//   function appendMessage(role, text, modelUsed) {
//     const wrap = document.createElement("div");
//     wrap.className = role === "user" ? "user-message" : "bot-message";

//     const body = document.createElement("div");
//     body.textContent = text;
//     wrap.appendChild(body);

//     if (role === "assistant" && text !== "Thinking...") {
//       const meta = document.createElement("div");
//       meta.className = "msg-meta";
//       meta.textContent = modelUsed ? `${modelUsed} · ` : "";

//       const copyBtn = document.createElement("button");
//       copyBtn.type = "button";
//       copyBtn.className = "copy-btn";
//       copyBtn.textContent = "Copy";
//       copyBtn.addEventListener("click", () => {
//         navigator.clipboard?.writeText(text);
//         copyBtn.textContent = "Copied";
//         setTimeout(() => (copyBtn.textContent = "Copy"), 1200);
//       });

//       meta.appendChild(copyBtn);
//       wrap.appendChild(meta);
//     }

//     chatMessages.appendChild(wrap);
//     chatMessages.scrollTop = chatMessages.scrollHeight;
//     return wrap;
//   }

//   async function sendPrompt(prompt) {
//     const model = modelSelect ? modelSelect.value : "gemini-2.5-flash";
//     lastPrompt = prompt;
//     retryBtn.hidden = true;
//     sendButton.disabled = true;
//     const loading = appendMessage("assistant", "Thinking...");

//     try {
//       const res = await fetch("/api/chat", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ prompt, model })
//       });
//       const data = await res.json();
//       loading.remove();
//       if (!res.ok || !data.reply) {
//         appendMessage("assistant", data.error || "Request failed.");
//         retryBtn.hidden = false;
//         setStatus("API Error", false);
//         return;
//       }
//       appendMessage("assistant", data.reply, data.modelUsed || model);
//       setStatus("DB + AI Ready", true);
//     } catch {
//       loading.remove();
//       appendMessage("assistant", "Network error reaching /api/chat.");
//       retryBtn.hidden = false;
//       setStatus("Server Offline", false);
//     } finally {
//       sendButton.disabled = false;
//       chatInput.focus();
//     }
//   }

//   fetch("/api/chat")
//     .then((r) => r.json())
//     .then((data) => {
//       if (Array.isArray(data.messages) && data.messages.length) {
//         chatMessages.innerHTML = "";
//         data.messages.forEach((m) => appendMessage(m.role, m.content, m.modelUsed));
//       }
//     })
//     .catch(() => setStatus("History Unavailable", false));

//   chatForm.addEventListener("submit", (e) => {
//     e.preventDefault();
//     const prompt = chatInput.value.trim();
//     if (!prompt) return;
//     appendMessage("user", prompt);
//     chatInput.value = "";
//     sendPrompt(prompt);
//   });

//   retryBtn.addEventListener("click", () => {
//     if (lastPrompt) sendPrompt(lastPrompt);
//   });

//   clearBtn.addEventListener("click", async () => {
//     await fetch("/api/chat", { method: "DELETE" });
//     chatMessages.innerHTML = '<div class="bot-message">Memory cleared. Ask a new question.</div>';
//   });
// });

const chatToggle = document.getElementById("chatToggle");
const chatWindow = document.getElementById("chatWindow");
const chatClose = document.getElementById("chatClose");
const chatClear = document.getElementById("chatClear");
const chatForm = document.getElementById("chatForm");
const chatInput = document.getElementById("chatInput");
const chatMessages = document.getElementById("chatMessages");
const modelSelect = document.getElementById("modelSelect");
const modeSelect = document.getElementById("modeSelect");
const sendButton = document.getElementById("sendButton");
const chatChips = document.getElementById("chatChips");
const API_URL = "/api/chat";
function appendMessage(role, content, modelUsed = "") {
  const bubble = document.createElement("div");
  bubble.className = role === "user" ? "user-message" : "bot-message";
  bubble.textContent = content;

  if (role === "assistant" && modelUsed) {
    const meta = document.createElement("div");
    meta.className = "bot-meta";
    meta.innerHTML = `<span>Model: ${modelUsed}</span>`;
    const copyBtn = document.createElement("button");
    copyBtn.type = "button";
    copyBtn.className = "copy-btn";
    copyBtn.textContent = "Copy";
    copyBtn.onclick = () => {
      navigator.clipboard.writeText(content);
      copyBtn.textContent = "Copied";
      setTimeout(() => (copyBtn.textContent = "Copy"), 1500);
    };
    meta.appendChild(copyBtn);
    bubble.appendChild(meta);
  }

  chatMessages.appendChild(bubble);
  chatMessages.scrollTop = chatMessages.scrollHeight;
  return bubble;
}

async function loadHistory() {
  try {
    const res = await fetch("/api/chat");
    const data = await res.json();
    if (res.ok && Array.isArray(data.messages) && data.messages.length) {
      chatMessages.innerHTML = "";
      data.messages.forEach((m) => appendMessage(m.role, m.content, m.modelUsed));
    }
  } catch (err) {
    console.error("Failed to load history:", err);
  }
}
function stripMarkdownSymbols(input = "") {
  return String(input)
    .replace(/\r\n/g, "\n")
    .replace(/^#{1,6}\s*/gm, "")
    .replace(/\*\*(.*?)\*\*/g, "$1")
    .replace(/__(.*?)__/g, "$1")
    .replace(/`{1,3}([^`]*)`{1,3}/g, "$1")
    .replace(/^\s*[\*\-•]+\s+/gm, "")
    .replace(/[ \t]+$/gm, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}
async function sendPrompt(promptText) {
  const prompt = promptText.trim();
  if (!prompt) return;

  appendMessage("user", prompt);
  chatInput.value = "";
  chatInput.disabled = true;
  sendButton.disabled = true;

  const thinking = appendMessage("assistant", "Analyzing clinical reference...");

  try {
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        prompt,
        model: modelSelect.value,
        mode: modeSelect ? modeSelect.value : "concise",
      }),
    });
    const data = await res.json();
    thinking.remove();

    if (!res.ok) {
      appendMessage("assistant", data.error || "Request failed. Check API keys in .env.");
      return;
    }
    appendMessage("assistant", data.reply, data.modelUsed);
  } catch (err) {
    thinking.remove();
    appendMessage("assistant", "Network error reaching /api/chat.");
  } finally {
    chatInput.disabled = false;
    sendButton.disabled = false;
    chatInput.focus();
  }
}

chatToggle?.addEventListener("click", () => {
  const opening = chatWindow.hidden;
  chatWindow.hidden = !opening;
  chatToggle.setAttribute("aria-expanded", String(opening));
  if (opening) chatInput.focus();
});

chatClose?.addEventListener("click", () => {
  chatWindow.hidden = true;
  chatToggle.setAttribute("aria-expanded", "false");
});

chatClear?.addEventListener("click", async () => {
  await fetch("/api/chat", { method: "DELETE" });
  chatMessages.innerHTML =
    '<div class="bot-message">Conversation cleared. Ask a new medical question anytime.</div>';
});

chatChips?.addEventListener("click", (e) => {
  const btn = e.target.closest(".chip-btn");
  if (btn) sendPrompt(btn.dataset.prompt);
});

chatForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  sendPrompt(chatInput.value);
});

loadHistory();