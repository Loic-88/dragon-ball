import type { SubmitEvent } from "react";
import "../css/CreateCharacterPage.css";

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
        <label className="label">
          Name
          <input className="label" type="text" name="name" />
        </label>
        <label className="label">
          Category
          <textarea className="label" name="category"></textarea>
        </label>
        <label className="label">
          Description
          <textarea className="label" name="description"></textarea>
        </label>
        <label className="label">
          Image
          <input className="label" type="url" name="image" />
        </label>
        <button className="label" type="submit">
          Enregistrer
        </button>
      </form>
    </>
  );
}
