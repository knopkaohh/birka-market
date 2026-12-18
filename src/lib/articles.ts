/** Полезные материалы, которые живут в разделе «Статьи», а не в ленте новостей. */
export const articleSlugs = [
  "chto-takoe-birka",
  "zachem-nuzhny-birki",
  "sostavnik-razmernik-brend",
  "kuda-vshivat-birku",
  "navesnaya-birka-i-birkoderzhatel",
  "zhakkard-satin-hlopok-neylon",
  "zhiv-li-glyanets",
  "birki-v-2026-godu",
  "bumazhnye-pakety",
  "zip-pakety-shelkografiya-fleksografiya",
  "birki-kotorye-ne-zahochetsya-srezat",
  "birki-2026-tsifrovaya-prozrachnost",
  "logisticheskii-kollaps-iz-kitaya",
  "protsess-izgotovleniya-birok",
  "kak-birki-vliyayut-na-pokupku",
  "zhakkardovye-birki-na-kleevoi-osnove",
  "ne-tolko-birki",
  "dtf-vyshivka-ili-shelkografiya",
  "birki-dlya-wildberries-i-ozon",
  "upakovka-dlya-marketpleisov",
] as const;

const articleSlugSet = new Set<string>(articleSlugs);

export function isArticle(slug: string) {
  return articleSlugSet.has(slug);
}
