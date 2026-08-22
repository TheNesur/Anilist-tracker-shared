var RE_DIACRITICS = /[\u0300-\u036f]/g;
var RE_POSSESSIVE = /['\u2018\u2019\u02BC`]s\b/gi;
var RE_APOSTROPHE = /['\u2018\u2019\u02BC`]/g;
var RE_NON_WORD = /[^\w\s]/g;
var RE_WHITESPACE = /\s+/g;

function stripDiacriticsAndApostrophes(s) {
  return s
    .normalize("NFD")
    .replace(RE_DIACRITICS, "")
    .replace(RE_POSSESSIVE, " ")
    .replace(RE_APOSTROPHE, " ");
}

export function normalizeForAlias(title) {
  return stripDiacriticsAndApostrophes(title)
    .replace(RE_NON_WORD, " ")
    .replace(RE_WHITESPACE, " ")
    .trim()
    .toLowerCase();
}

export function normalizeForSearch(title) {
  return stripDiacriticsAndApostrophes(title)
    .replace(RE_NON_WORD, " ")
    .replace(RE_WHITESPACE, " ")
    .trim();
}

export function normalizeForMatch(title) {
  return stripDiacriticsAndApostrophes(title)
    .toLowerCase()
    .replace(RE_NON_WORD, "")
    .replace(RE_WHITESPACE, " ")
    .trim();
}
