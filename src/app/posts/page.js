import { supabase } from "@/utils/db";

export default async function PostsPage({ searchParams }) {
  const order = searchParams?.order === "asc";

  const { data: posts } = await supabase
    .from("post")
    .select("*")
    .order("created_at", { ascending: order });
  console.log(posts);

  return (
    <div>
      <a href="/posts?order=asc">Sort ASC</a>
      <a href="/posts?order=desc">Sort DESC</a>

      {posts.map((p) => (
        <div key={p.id}>
          <a href={`/posts/${p.id}`}>
            <h3>{p.title}</h3>
          </a>
        </div>
      ))}
    </div>
  );
}
