for (const button of document.querySelectorAll("[data-copy]")) {
  button.addEventListener("click", async () => {
    const code = document.getElementById(button.dataset.copy);
    try {
      await navigator.clipboard.writeText(code.textContent);
      button.textContent = "Copied";
      setTimeout(() => {
        button.textContent = "Copy";
      }, 2000);
    } catch {
      // The browser does not let the page copy: the text is selected for the person to do it.
      getSelection().selectAllChildren(code);
    }
  });
}

const volume = document.getElementById("volume");
volume?.addEventListener("input", () => {
  volume.previousElementSibling.textContent = `${volume.value}%`;
});
