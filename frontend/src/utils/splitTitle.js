export function splitTitle(title) {
  const [name, ...rest] = title.split(/\s[–|-]\s/);
  return { name, about: rest.join(" - ") };
}
