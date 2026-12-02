import type { SubmitEvent } from "react";

export default function CreateCharacterPage() {
  const hSubmit = (evt: SubmitEvent<HTMLFormElement>) => {
    evt.preventDefault();
    const formData = new FormData(evt.target);
    const data = Object.fromEntries(formData);

    fetch("http://localhost:3000/characters", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
  };

  return (
    <>
      <h1>Créer un nouveau personnage</h1>
      <form onSubmit={hSubmit}>
        <label>
          Name
          <input type="text" name="name" />
        </label>
        <label>
          Category
          <textarea name="category"></textarea>
        </label>
        <label>
          Description
          <textarea name="description"></textarea>
        </label>
        <label>
          Image
          <input type="url" name="image" />
        </label>
        <button type="submit">Enregistrer</button>
      </form>
    </>
  );
}
