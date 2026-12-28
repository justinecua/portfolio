import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import Spinner from "../Spinner";
import AuthorPhoto from "./AuthorPhoto";
import BlogRow from "./BlogRow";
import PostBody from "./PostBody";
import { formatDate } from "../../utils/formatDate";
import useSeo from "../../hooks/useSeo";
import { AUTHOR, SOCIALS } from "../../data/data";

const API = import.meta.env.VITE_API_BASE_URL;
const MORE_POSTS = 4;

const toPost = (p) => ({
  id: p.id,
  title: p.title,
  tag: p.tag,
  excerpt: p.excerpt,
  min: p.read_time,
  date: p.published_date,
  content: p.content || [],
});

// keyed by id so moving to another post starts from a clean state
function BlogDetail() {
  const { id } = useParams();
  return <PostPage key={id} id={id} />;
}

function PostPage({ id }) {
  const [post, setPost] = useState(null);
  const [all, setAll] = useState([]);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  useSeo({
    title: post?.title || "Blog",
    description: post?.excerpt,
    path: `/blog/${id}`,
  });

  useEffect(() => {
    fetch(`${API}posts/${id}/`)
      .then((res) => (res.ok ? res.json() : null))
      .then((p) => setPost(p ? toPost(p) : null))
      .catch((err) => console.error("Error fetching post:", err))
      .finally(() => setLoading(false));
  }, [id]);

  useEffect(() => {
    fetch(`${API}posts/`)
      .then((res) => res.json())
      .then((data) =>
        setAll(
          data
            .map(toPost)
            .sort((a, b) => (b.date || "").localeCompare(a.date || "")),
        ),
      )
      .catch(() => {});
  }, []);

  if (loading) return <Spinner />;
  if (!post)
    return (
      <div className="tab-content center">
        <p className="muted">Post not found.</p>
        <Link to="/blog" className="btn-outline btn-sm">
          Back to blog
        </Link>
      </div>
    );

  const morePosts = all.filter((p) => p.id !== post.id).slice(0, MORE_POSTS);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // clipboard blocked - nothing to do
    }
  };

  return (
    <div className="tab-content">
      <article className="post">
        <Link to="/blog" className="post-link">
          All posts
        </Link>

        <header className="post-head">
          <h1 className="post-title">{post.title}</h1>
          {post.excerpt && <p className="post-excerpt">{post.excerpt}</p>}

          <div className="post-byline">
            <AuthorPhoto />
            <div>
              <p className="post-author">{AUTHOR.name}</p>
              <p>
                {formatDate(post.date)}
                {post.min && `, ${parseInt(post.min, 10) || post.min} min read`}
              </p>
            </div>
            <button type="button" className="post-link" onClick={copyLink}>
              {copied ? "Link copied" : "Copy link"}
            </button>
          </div>
        </header>

        <PostBody content={post.content} />

        <footer className="post-about">
          <AuthorPhoto />
          <div>
            <p className="post-author">{AUTHOR.name}</p>
            <p>{AUTHOR.bio}</p>
            <p className="post-about-links">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="post-link"
                >
                  {s.label}
                </a>
              ))}
            </p>
          </div>
        </footer>
      </article>

      {morePosts.length > 0 && (
        <section className="post-more">
          <h2>More posts</h2>
          <ul className="blog-list">
            {morePosts.map((p) => (
              <BlogRow key={p.id} post={p} />
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}

export default BlogDetail;
