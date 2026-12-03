import { useEffect, useState, type SubmitEvent } from "react";
import { useNavigate, useParams } from "react-router";
import type { Character } from "../types/Character";
import { toast } from "react-toastify";
import "../css/EditCharacterPage.css";

export default function EditLogPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [character, setCharacter] = useState<Character | null>(null);

  useEffect(() => {
    async function fetchData() {
      const rawData = await fetch(`http://localhost:3000/characters/${id}`);
      const cleanData = (await rawData.json()) as Character;
      setCharacter(cleanData);
    }
    fetchData();
  }, []);

  const hSubmit = async (evt: SubmitEvent<HTMLFormElement>) => {
    evt.preventDefault();
    const formData = new FormData(evt.target);
    const data = Object.fromEntries(formData);

    await fetch(`http://localhost:3000/characters/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    navigate(`/${id}`);
    toast("Personnage modifié avec succès !");
  };

  if (character === null) {
    return <p>Waiting for Character n°{id}...</p>;
  }

  return (
    <article>
      <h1>
        Edition du Personnage n°{id}: {character.name}
      </h1>
      <form onSubmit={hSubmit}>
        <label className="label">
          Name
          <input
            className="label"
            type="text"
            name="name"
            defaultValue={character.name}
          />
        </label>
        <label className="label">
          Category
          <textarea
            className="label"
            name="category"
            defaultValue={character.category}
          ></textarea>
        </label>
        <label className="label">
          Description
          <textarea
            className="label"
            name="description"
            defaultValue={character.description}
          ></textarea>
        </label>
        <label className="label">
          Image
          <input
            className="label"
            type="url"
            name="image"
            defaultValue={character.image}
          />
        </label>
        <button className="label" type="submit">
          Enregistrer
        </button>
      </form>
    </article>
  );
}
