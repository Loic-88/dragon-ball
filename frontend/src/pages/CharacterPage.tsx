import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import type { Character } from "../types/Character";
import { toast } from "react-toastify";
import "../css/CharacterPage.css";

export default function CharacterPage() {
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

  const hDeleteCharacter = async () => {
    if (confirm("Etes vous sur de vouloir supprimer ce personnage ?")) {
      await fetch(`http://localhost:3000/characters/${id}`, {
        method: "DELETE",
      });
      navigate("/");
      toast("Personnage supprimé avec succès !");
    }
    // sinon
    //   🤷
  };

  if (character === null) {
    return <p>Waiting for Character n°{id}...</p>;
  }

  return (
    <article>
      <h2>
        {character.name} (n°{id})
        <button className="button" onClick={hDeleteCharacter}>
          ❌
        </button>
        <Link to={`/editCharacter/${id}`}>✏️</Link>
      </h2>
      <p className="category">{character.category}</p>
      <p className="image">
        <img src={character.image} alt={character.name} />
      </p>
      <p className="description">{character.description}</p>
    </article>
  );
}
