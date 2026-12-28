export function parseImages(text) {
  return text
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const [src, ...alt] = line.split("|");
      return { src: src.trim(), alt: alt.join("|").trim() };
    });
}
