const username = document.querySelector("#discord-username");
const copyButton = document.querySelector("#copy-discord");
const status = document.querySelector("#copy-status");

copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(username.textContent.trim());
    status.textContent = "Copied Discord username.";
  } catch {
    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(username);
    selection.removeAllRanges();
    selection.addRange(range);
    status.textContent = "Username selected. Copy it manually.";
  }
});
