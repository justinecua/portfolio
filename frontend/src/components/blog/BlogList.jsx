import { useState } from "react";
import Spinner from "../Spinner";
import BlogRow from "./BlogRow";
import usePosts from "../../hooks/usePosts";
import useSeo from "../../hooks/useSeo";

function BlogList() {
  useSeo({
    title: "Blog",
    description: "Notes and tutorials by Justine Cua on mobile and web development.",
    path: "/blog",
  });
  const { posts, loading } = usePosts();
  const [query, setQuery] = useState("");

  if (loading) return <Spinner />;

  if (!posts.length)
    return (
      <div className="tab-content center">
        <div className="empty-icon">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <polyline points="14 2 14 8 20 8" />
            <line x1="16" y1="13" x2="8" y2="13" />
            <line x1="16" y1="17" x2="8" y2="17" />
            <polyline points="10 9 9 9 8 9" />
          </svg>
        </div>
        <p className="muted">No posts yet.</p>
        <p className="muted-sub">
          Check back soon - something's being written.
        </p>
      </div>
    );

  const q = query.trim().toLowerCase();
  const shown = posts.filter(
    (p) =>
      !q ||
      [p.title, p.tag, p.excerpt].some((text) =>
        (text || "").toLowerCase().includes(q),
      ),
  );

  return (
    <div className="tab-content">
      <div className="section-wrap">
        <header className="blog-head">
          <h1 className="blog-heading">Blog</h1>
          <input
            type="search"
            className="blog-search"
            placeholder="Search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search posts"
          />
        </header>

        {shown.length === 0 && (
          <p className="blog-empty">
            No posts match “{query}”.{" "}
            <button type="button" onClick={() => setQuery("")}>
              Clear search
            </button>
          </p>
        )}

        <ul className="blog-list">
          {shown.map((post) => (
            <BlogRow key={post.id} post={post} />
          ))}
        </ul>
      </div>
    </div>
  );
}

export default BlogList;
