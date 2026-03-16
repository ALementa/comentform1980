import { supabase } from "@/utils/db";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import AddComment from "@/components/AddComment";
import Comments from "@/components/Comments";
import DeleteButton from "@/components/DeleteButton";

export default async function OnePost({ params }) {
  const { id } = await params;

  // import pg
  // setup database connection
  // query posts table for the individual post
  // `SELECT * FROM posts WHERE id = $1`, [id]
  // we get the array that's in .rows but there should only be one entry, so we can use [0]
  const { data: post } = await supabase
    .from("post")
    .select("*")
    .eq("id", id)
    .single();

  if (!post) {
    return <h2>Post not found</h2>;
  }

  async function deletePost() {
    "use server";
    await supabase.from("post").delete().eq("id", id);
    revalidatePath("/posts");
    redirect("/posts");
  }

  return (
    <div>
      <h2>{post.title}</h2>
      <p>{post.content}</p>
      <p>{post.created_at}</p>
      <form action={deletePost}>
        <button type="submit">Delete</button>
      </form>
      <AddComment id={id} />
      <Comments id={id} />
    </div>
  );
}
