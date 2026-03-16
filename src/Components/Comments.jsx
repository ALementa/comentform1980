import { supabase } from "@/utils/db";

export default async function Comments({ id }) {
  // import pg
  // setup database connection
  // query the comments table
  // `SELECT comments.* FROM comments JOIN posts ON comments.post_id = posts.id WHERE comments.post_id = $1`, [id]
  const { data: comments } = await supabase
    .from("comment")
    .select("*")
    .eq("post_id", id)
    .order("created_at", { ascending: false });
  return (
    <div>
      {" "}
      {comments.map((c) => (
        <div key={c.id}>
          {" "}
          <p>{c.content}</p> <p>{c.created_at}</p>{" "}
        </div>
      ))}{" "}
    </div>
  );
}
