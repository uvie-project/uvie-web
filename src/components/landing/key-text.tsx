// Translators mark literal keystrokes with backticks, in any word order.
export function KeyText({ children }: { children: string }) {
  return children.split(/`([^`]+)`/).map((part, i) =>
    i % 2 ? <kbd key={i}>{part}</kbd> : part
  );
}
