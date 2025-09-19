export function createEl(
  tagName: string,
  className?: string,
  text?: string,
): HTMLElement {
  const el = document.createElement(tagName);
  if (className) el.className = className;
  if (text) el.textContent = text;
  return el;
}

export function parseOptions(value: string | null): string[] {
  if (!value) return [];
  try {
    const result = JSON.parse(value);
    return Array.isArray(result) ? result : [];
  } catch {
    return [];
  }
}

export function addStyles(shadow: ShadowRoot, css: string): void {
  const style = document.createElement("style");

  style.textContent = css;
  shadow.appendChild(style);
}

export function closeOnOutsideClick(
  container: HTMLElement,
  onClose: () => void,
): void {
  document.addEventListener("click", (e) => {
    if (!container.contains(e.target as Node)) {
      onClose();
    }
  });
}
