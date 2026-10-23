export function previewLog(text: string, maxChars = 60000): { text: string; truncated: boolean } {
  if (text.length <= maxChars) return { text, truncated: false };

  const cut = text.length - maxChars;
  const nextNewline = text.indexOf("\n", cut);
  const start = nextNewline >= 0 ? nextNewline + 1 : cut;
  return { text: text.slice(start), truncated: true };
}
