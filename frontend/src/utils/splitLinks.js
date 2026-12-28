const URL_PATTERN = /(https?:\/\/\S*[^\s.,;:!?)])/;

export function splitLinks(text) {
  return text
    .split(URL_PATTERN)
    .filter(Boolean)
    .map((part) => ({ text: part, isLink: URL_PATTERN.test(part) }));
}
