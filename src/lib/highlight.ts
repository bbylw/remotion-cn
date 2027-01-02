const TOKEN =
  /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|('[^'\n]*'|"[^"\n]*"|`[^`]*`)|(<\/?[A-Za-z][\w.-]*)|(import|from|export|const|let|return|await|async|function|new|type|interface|extends|true|false)\b|(\d+(?:\.\d+)?)\b/g;

const escapeHtml = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function highlight(code: string): string {
  let html = "";
  let cursor = 0;

  for (const match of code.matchAll(TOKEN)) {
    const index = match.index ?? 0;
    html += escapeHtml(code.slice(cursor, index));

    const [full, comment, string, tag, keyword] = match;
    const className = comment
      ? "tok-comment"
      : string
        ? "tok-string"
        : tag
          ? "tok-tag"
          : keyword
            ? "tok-keyword"
            : "tok-number";

    html += `<span class="${className}">${escapeHtml(full)}</span>`;
    cursor = index + full.length;
  }

  html += escapeHtml(code.slice(cursor));
  return html;
}
