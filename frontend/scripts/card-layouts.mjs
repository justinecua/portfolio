const COLORS = { bg: "#fbfbfa", text: "#141414", dim: "#6e6e6e", line: "#dededc" };
const STORY_WIDTH = 1080;
const STORY_PADDING = 80;
const STORY_IMAGE_GAP = 24;
const STORY_IMAGE_MAX_HEIGHT = 760;

export const LINK_SIZE = { width: 1200, height: 630 };
export const STORY_SIZE = { width: STORY_WIDTH, height: 1920 };

export const h = (type, style, children, props = {}) => ({
  type,
  props: { ...props, style, children },
});

const text = (style, value) => h("div", { display: "flex", ...style }, value);

const photo = (image, width, height, style = {}) =>
  h("img", { width, height, border: `1px solid ${COLORS.line}`, borderRadius: 20, ...style }, undefined, {
    src: image.src,
    width,
    height,
  });

const isPortrait = (image) => image.height > image.width;

const titleSize = (title, sizes) =>
  title.length > 60 ? sizes[2] : title.length > 38 ? sizes[1] : sizes[0];

const byline = (author, size) =>
  h("div", { display: "flex", alignItems: "center" }, [
    h("img", { width: size, height: size, borderRadius: size / 2, marginRight: size * 0.3 }, undefined, {
      src: author.src,
      width: size,
      height: size,
    }),
    h("div", { display: "flex", flexDirection: "column", fontSize: size * 0.4, lineHeight: 1.3 }, [
      text({ fontWeight: 600 }, "Justine Cua"),
      text({ color: COLORS.dim }, "justinecua.online"),
    ]),
  ]);

export function linkCard({ post, images, author }) {
  const image = images[0];
  const textWidth = !image ? 1040 : isPortrait(image) ? 680 : 560;
  const imageWidth = image && isPortrait(image) ? 330 : 720;

  return h(
    "div",
    {
      display: "flex",
      boxSizing: "border-box",
      width: "100%",
      height: "100%",
      padding: 72,
      background: COLORS.bg,
      color: COLORS.text,
      fontFamily: "General Sans",
      overflow: "hidden",
    },
    [
      h("div", { display: "flex", flexDirection: "column", justifyContent: "space-between", width: textWidth }, [
        text(
          {
            fontSize: titleSize(post.title, image ? [68, 60, 50] : [84, 76, 64]),
            fontWeight: 600,
            lineHeight: 1.12,
            letterSpacing: "-0.03em",
          },
          post.title,
        ),
        byline(author, 68),
      ]),
      image &&
        photo(image, imageWidth, (imageWidth * image.height) / image.width, {
          position: "absolute",
          top: isPortrait(image) ? 56 : 110,
          left: isPortrait(image) ? 810 : 690,
        }),
    ].filter(Boolean),
  );
}

function storyImages(images) {
  const shown = isPortrait(images[0]) ? images.filter(isPortrait).slice(0, 3) : images.slice(0, 1);
  const room = STORY_WIDTH - STORY_PADDING * 2 - STORY_IMAGE_GAP * (shown.length - 1);
  return h(
    "div",
    { display: "flex", gap: STORY_IMAGE_GAP, marginTop: 64 },
    shown.map((image) => {
      const width = Math.min(room / shown.length, (STORY_IMAGE_MAX_HEIGHT * image.width) / image.height);
      return photo(image, width, (width * image.height) / image.width);
    }),
  );
}

export function storyCard({ post, images, author }) {
  return h(
    "div",
    {
      display: "flex",
      flexDirection: "column",
      boxSizing: "border-box",
      width: "100%",
      height: "100%",
      padding: `270px ${STORY_PADDING}px 0`,
      background: COLORS.bg,
      color: COLORS.text,
      fontFamily: "General Sans",
    },
    [
      byline(author, 92),
      text(
        {
          marginTop: 64,
          fontSize: titleSize(post.title, images.length ? [96, 84, 70] : [120, 108, 88]),
          fontWeight: 600,
          lineHeight: 1.1,
          letterSpacing: "-0.03em",
        },
        post.title,
      ),
      text({ marginTop: 32, fontSize: 40, lineHeight: 1.4, color: COLORS.dim }, post.excerpt),
      images.length > 0 && storyImages(images),
    ].filter(Boolean),
  );
}
