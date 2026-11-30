/*
- type evt: SubmitEvent<HTMLFormElement>
- headers: { "Content-Type": "application/json" },
- body: JSON.stringify(data),
- const data = Object.fromEntries(formData);

ℹ️ Version formData seul: bonne pour l'upload de fichiers (backend->multer)
*/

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
      <h1>Créer un nouveau Character</h1>
      <form onSubmit={hSubmit}>
        <label>
          Name
          <input type="name" name="name" />
        </label>
        <label>
          Category
          <textarea name="category"></textarea>
        </label>
        <button type="submit">Enregistrer</button>
      </form>
    </>
  );
}
