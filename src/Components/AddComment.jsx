import { revalidatePath } from "next/cache";
import { supabase } from "@/utils/db";

export default async function AddComment({ id }) {
  // import pg
  // setup database connection

  async function handleComment(formData) {
    "use server";

    const { content } = Object.fromEntries(formData);

    // const newComment = db.query(
    //   `INSERT INTO comments (content, post_id) VALUES ($1, $2)`,
    //   [content, id],
    // );
    await supabase.from("comment").insert({ content, post_id: id });
    revalidatePath(`/posts/${id}`);
  }

  return (
    <>
      <form action={handleComment}>
        <label htmlFor="content">Enter a comment</label>
        <textarea name="content" required />
        <button type="submit">Submit</button>
      </form>
    </>
  );
}
