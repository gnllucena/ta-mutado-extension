console.log("Mute Reminder script loaded");

function attachMuteReminder() {
  const chatInput = document.querySelector(
    'div[data-a-target="chat-input"][contenteditable="true"]'
  );
  if (!chatInput || chatInput.dataset.muteReminderAttached) return;

  chatInput.dataset.muteReminderAttached = "true";

  chatInput.addEventListener(
    "keydown",
    function (e) {
      if (e.key === "Enter" && !e.shiftKey) {
        const confirmed = confirm("Você mutou a stream?");
        if (!confirmed) {
          e.preventDefault();
          e.stopPropagation();
        }
      }
    },
    true
  );
}

// Twitch loads chat dynamically, so we use MutationObserver
const observer = new MutationObserver(() => {
  attachMuteReminder();
});

observer.observe(document.body, { childList: true, subtree: true });

// Also try attaching immediately in case chat is already loaded
attachMuteReminder();
