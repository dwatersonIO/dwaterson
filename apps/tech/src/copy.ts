document.querySelectorAll("pre").forEach((pre) => {
  const button = document.createElement("button");
  button.textContent = "Copy code";
  button.onclick = async () => {
    try {
      await navigator.clipboard.writeText(pre.innerText);
      button.textContent = "Copied";
    } catch {
      button.textContent = "Copy unavailable";
    }
    setTimeout(() => (button.textContent = "Copy code"), 1800);
  };
  pre.before(button);
});
