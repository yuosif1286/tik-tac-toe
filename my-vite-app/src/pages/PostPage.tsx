import { usePosts } from "../api/usePosts";

export default function TestQuery() {
  const { data, isLoading, error, isFetching } = usePosts();

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Error loading posts</p>;

  return (
    <div>
      <h2>Posts {isFetching && "(Refreshing...)"}</h2>

      {data?.slice(0, 10).map(post => (
        <div key={post.id} style={{ marginBottom: 16 }}>
          <b>{post.title}</b>
          <p>{post.body}</p>
        </div>
      ))}
    </div>
  );
}
