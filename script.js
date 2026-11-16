const loginCard = document.getElementById("loginCard");
const loginForm = document.getElementById("loginForm");
const username = document.getElementById("username");
const password = document.getElementById("password");
const hint = document.getElementById("hint");
const copyHtml = document.getElementById("copyHtml");

function handleLogin() {
  const user = username.value.trim();
  const pass = password.value.trim();

  if (!user || !pass) {
    hint.textContent = "Please enter username and password.";
    return;
  }

  hint.textContent = "";
  loginCard.classList.add("is-success");
}

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();
  handleLogin();
});

// Expose the same function name shown in the video source snippet.
window.handleLogin = handleLogin;

copyHtml.addEventListener("click", async () => {
  const snippet = document.getElementById("htmlSnippet").textContent;
  try {
    await navigator.clipboard.writeText(snippet);
  } catch {
    const area = document.createElement("textarea");
    area.value = snippet;
    document.body.append(area);
    area.select();
    document.execCommand("copy");
    area.remove();
  }
  copyHtml.textContent = "Copied!";
  window.setTimeout(() => { copyHtml.textContent = "Copy HTML"; }, 1300);
});

// Clicking the success card resets it so the demo can be replayed.
loginCard.addEventListener("click", (event) => {
  if (loginCard.classList.contains("is-success")) {
    loginCard.classList.remove("is-success");
    loginForm.reset();
    hint.textContent = "";
  }
});
