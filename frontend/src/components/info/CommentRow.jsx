function CommentList({ comments, ...props }) {
  return (
    <ul className="wl-list" {...props}>
      {comments.map((comment) => (
        <li key={comment.text}>
          {comment.text}
          <span>{comment.name}</span>
        </li>
      ))}
    </ul>
  );
}

function CommentRow({ comments, reverse = false }) {
  return (
    <div className={reverse ? "wl-row wl-row-reverse" : "wl-row"}>
      <CommentList comments={comments} />
      <CommentList comments={comments} aria-hidden="true" />
    </div>
  );
}

export default CommentRow;
