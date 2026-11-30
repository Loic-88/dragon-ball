import { Link, Route, Routes } from "react-router";
import HomePage from "./pages/HomePage";
import CharacterPage from "./pages/CharacterPage";
import CreateCharacterPage from "./pages/CreateCharacterPage";

function App() {
  return (
    <>
      <header>
        <nav>
          <ul>
            <li>
              <Link to="/">Back to la maison !</Link>
            </li>
            <li>
              <Link to="/createCharacter">Créer un Character</Link>
            </li>
          </ul>
        </nav>
      </header>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/:id" element={<CharacterPage />} />
        <Route path="/createCharacter" element={<CreateCharacterPage />} />
      </Routes>
    </>
  );
}

export default App;
