// Framework-free DOM component. Import it from any entry script.
export function header({ title = "Site header" } = {}) {
  const el = document.createElement("header");
  el.className = "prism-header";
  el.dataset.prism = "header";

  const heading = document.createElement("strong");
  heading.textContent = title;
  el.append(heading);

  return el;
}

export function mount(target = document.body, options) {
  const el = header(options);
  target.prepend(el);
  return el;
}
