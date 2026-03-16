import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { supabase } from "@/utils/db";

export default async function NewPost() {
  // import pg
  // setup database connection
  // query the database

  async function handleSubmit(formData) {
    "use server";
    const { title, content } = Object.fromEntries(formData);

    // query the database here, insert this data
    await supabase.from("post").insert({ title, content });

    revalidatePath("/posts");
    redirect("/posts");
  }

  return (
    <form action={handleSubmit}>
      <label htmlFor="title">Title:</label>
      <input name="title" required />
      <label htmlFor="content">Content:</label>
      <textarea name="content" required />
      <button type="submit">Create</button>
    </form>
  );
}
