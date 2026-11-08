export const el = <K extends keyof HTMLElementTagNameMap>(
  tag: K,
  className = '',
  text = '',
  children: Node[] = [],
): HTMLElementTagNameMap[K] => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  if (children.length > 0) node.append(...children);
  return node;
};

/** Writing the same text again still replaces the text node and lays the line out anew. */
export const setText = (node: HTMLElement, text: string): void => {
  if (node.textContent !== text) node.textContent = text;
};

// Reuse keyed rows and their controls so polling doesn't interrupt an interaction.
// Retained event handlers must refer only to the node's stable identity.
export const reconcileChildren = (parent: HTMLElement, next: HTMLElement[]): void => {
  const focused = document.activeElement;
  const keyed = new Map([...parent.children].map((node) => [node.getAttribute('data-key'), node]));
  for (const [index, fresh] of next.entries()) {
    const key = fresh.getAttribute('data-key');
    const current = key === null ? parent.children[index] : keyed.get(key);
    let node = fresh;
    if (current instanceof HTMLElement && current.tagName === fresh.tagName && current.getAttribute('data-key') === key) {
      node = current;
      // Stop owns its confirmation, timeout and pending state until its target changes.
      if (!current.matches('.stop')) {
        for (const attribute of [...current.attributes]) {
          if (!fresh.hasAttribute(attribute.name)) current.removeAttribute(attribute.name);
        }
        for (const attribute of [...fresh.attributes]) {
          if (current.getAttribute(attribute.name) !== attribute.value) current.setAttribute(attribute.name, attribute.value);
        }
        if (fresh.children.length === 0) {
          if (current.textContent !== fresh.textContent) current.textContent = fresh.textContent;
        } else {
          reconcileChildren(current, [...fresh.children] as HTMLElement[]);
        }
      }
    }
    if (parent.children[index] !== node) parent.insertBefore(node, parent.children[index] ?? null);
  }
  while (parent.children.length > next.length) parent.lastElementChild!.remove();
  if (focused instanceof HTMLElement && focused.isConnected && document.activeElement !== focused) focused.focus({ preventScroll: true });
};
