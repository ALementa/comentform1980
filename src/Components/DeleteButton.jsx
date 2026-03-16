// "use client";
// on button click.
// if I want to respond to a user input and run something?
// export default function DeleteButton({ handleDelete }) {
//   return <button onClick={handleDelete}>Delete</button>;
// }
export default function DeleteButton({ handleDelete }) {
  return (
    <form action={handleDelete}>
      <button type="submit">Delete</button>
    </form>
  );
}
