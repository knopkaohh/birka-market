const longPhrases = [
  "бирки для одежды",
  "бирок для одежды",
  "бирками для одежды",
  "бирку для одежды",
  "бирки с логотипом",
  "бирок с логотипом",
  "бирками с логотипом",
  "бирку с логотипом",
];

const shortPhrases = ["бирками", "биркам", "биркой", "бирок", "бирке", "бирку", "бирки", "бирка"];

function phrasePattern(phrases: string[]) {
  return new RegExp(`(?<![\\p{L}])(${phrases.join("|")})(?![\\p{L}])`, "giu");
}

function linkOutsideMarkup(html: string, phrases: string[], limit: number, used: { count: number }) {
  const pattern = phrasePattern(phrases);
  const parts = html.split(/(<[^>]+>)/);
  let anchor = 0;
  let heading = 0;

  return parts
    .map((part) => {
      if (part.startsWith("<")) {
        if (/^<a\b/i.test(part)) anchor += 1;
        if (/^<\/a>/i.test(part)) anchor = Math.max(0, anchor - 1);
        if (/^<h[1-6]\b/i.test(part)) heading += 1;
        if (/^<\/h[1-6]>/i.test(part)) heading = Math.max(0, heading - 1);
        return part;
      }
      if (anchor > 0 || heading > 0 || used.count >= limit || !part) return part;

      return part.replace(pattern, (match) => {
        if (used.count >= limit) return match;
        used.count += 1;
        return `<a href="/birki">${match}</a>`;
      });
    })
    .join("");
}

export function linkBirkiMentions(html: string) {
  const used = { count: 0 };
  const withLong = linkOutsideMarkup(html, longPhrases, 3, used);
  return linkOutsideMarkup(withLong, shortPhrases, 3, used);
}
