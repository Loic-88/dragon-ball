import { useEffect, useState, type SubmitEvent } from "react";
import { useNavigate, useParams } from "react-router";
import type { Character } from "../types/Character";
import { toast } from "react-toastify";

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
        <label>
          Name
          <input type="text" name="name" defaultValue={character.name} />
        </label>
        <label>
          Category
          <textarea
            name="category"
            defaultValue={character.category}
          ></textarea>
        </label>
        <label>
          Description
          <textarea
            name="description"
            defaultValue={character.description}
          ></textarea>
        </label>
        <label>
          Image
          <input type="url" name="image" defaultValue={character.image} />
        </label>
        <button type="submit">Enregistrer</button>
      </form>
    </article>
  );
}
