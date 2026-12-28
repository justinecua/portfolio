import { splitTitle } from "./splitTitle";

export function pickFeatured(projects, names) {
  return names
    .map((name) =>
      projects.find((p) => p.logo && splitTitle(p.title).name === name),
    )
    .filter(Boolean);
}
