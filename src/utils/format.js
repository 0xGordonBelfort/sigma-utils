/**
 * formatNumber — group digits with locale separators.
 * @param {number} n
 * @param {string} [locale="en-US"]
 */
export function formatNumber(n, locale = "en-US") {
  return new Intl.NumberFormat(locale).format(n);
}

/**
 * truncate — shorten a string to `max` chars with an ellipsis.
 * @param {string} str
 * @param {number} max
 */
export function truncate(str, max) {
  if (str.length <= max) return str;
  return str.slice(0, max) + "…";
}
