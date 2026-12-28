import { useEffect, useState } from "react";

function usePosts() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_BASE_URL}posts/`)
      .then((res) => res.json())
      .then((data) => {
        const formatted = data.map((p) => ({
          id: p.id,
          title: p.title,
          tag: p.tag,
          excerpt: p.excerpt,
          date: p.published_date,
        }));
        formatted.sort((a, b) => (b.date || "").localeCompare(a.date || ""));
        setPosts(formatted);
      })
      .catch((err) => console.error("Error fetching posts:", err))
      .finally(() => setLoading(false));
  }, []);

  return { posts, loading };
}

export default usePosts;
