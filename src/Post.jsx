export default function Post({ post }) {
  return (
    <div className="card">
      <h4>{post.title}</h4>
      <p> 100 Post here: {post.body}</p>
    </div>
  );
}
