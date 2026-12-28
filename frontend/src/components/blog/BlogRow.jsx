import { Link } from "react-router-dom";
import { formatDate } from "../../utils/formatDate";

function BlogRow({ post, heading = "h2" }) {
  const Heading = heading;

  return (
    <li>
      <Link to={`/blog/${post.id}`} className="blog-row">
        <time dateTime={post.date} className="blog-row-date">
          {formatDate(post.date)}
        </time>
        <div>
          <Heading className="blog-row-title">{post.title}</Heading>
          {post.excerpt && <p className="blog-row-excerpt">{post.excerpt}</p>}
        </div>
      </Link>
    </li>
  );
}

export default BlogRow;
