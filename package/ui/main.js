// The panel: sw8shop calls mount() with an empty element. runAction() runs an action of this addon in the project that
// is open, and gives its output or throws an error with the reason.
function mount(root, { runAction }) {
  // The colors and the type are those of the window, by the names of its design tokens.
  const style = document.createElement("style");
  style.textContent = `
    .example { display: grid; gap: 12px; justify-items: start; padding: 20px; color: var(--text); font: 14px system-ui; }
    .example button { padding: 8px 14px; border: 1px solid var(--edge); border-radius: 10px; color: var(--text);
      background: var(--field); font: inherit; }
    .example output { color: var(--muted); overflow-wrap: anywhere; }
  `;

  const button = document.createElement("button");
  button.textContent = "Show the computer";
  const result = document.createElement("output");

  button.onclick = async () => {
    button.disabled = true;
    try {
      // As text and never as HTML: an output can hold anything.
      result.textContent = await runAction("computer");
    } catch (error) {
      result.textContent = error.message;
    } finally {
      button.disabled = false;
    }
  };

  const page = document.createElement("section");
  page.className = "example";
  page.append(button, result);
  root.replaceChildren(style, page);
}
