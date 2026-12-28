import { useState } from "react";
import { parseImages } from "../../utils/parseImages";
import { splitLinks } from "../../utils/splitLinks";

function CodeBlock({ text }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // clipboard blocked - nothing to do
    }
  };

  return (
    <div className="post-code">
      <pre>
        <code>{text}</code>
      </pre>
      <button type="button" onClick={copy}>
        {copied ? "Copied" : "Copy"}
      </button>
    </div>
  );
}

function PostImages({ text }) {
  return (
    <div className="post-images">
      {parseImages(text).map(({ src, alt }) => (
        <a key={src} href={src} target="_blank" rel="noreferrer">
          <img src={src} alt={alt} loading="lazy" />
        </a>
      ))}
    </div>
  );
}

function PostText({ text }) {
  return (
    <p>
      {splitLinks(text).map((part, i) =>
        part.isLink ? (
          <a key={i} href={part.text} target="_blank" rel="noreferrer">
            {part.text}
          </a>
        ) : (
          part.text
        ),
      )}
    </p>
  );
}

function PostBody({ content }) {
  if (!content || !content.length)
    return <p className="muted">No content available.</p>;

  return (
    <div className="post-body">
      {content.map((block) => {
        if (block.type === "h2") return <h2 key={block.id}>{block.text}</h2>;
        if (block.type === "code")
          return <CodeBlock key={block.id} text={block.text} />;
        if (block.type === "image")
          return <PostImages key={block.id} text={block.text} />;
        return <PostText key={block.id} text={block.text} />;
      })}
    </div>
  );
}

export default PostBody;
