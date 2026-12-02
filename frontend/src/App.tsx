import { Link, Route, Routes } from "react-router";
import "./css/App.css";
import HomePage from "./pages/HomePage";
import CharacterPage from "./pages/CharacterPage";
import CreateCharacterPage from "./pages/CreateCharacterPage";
import EditCharacterPage from "./pages/EditCharacterPage";
import Header from "./pages/Header";
import Footer from "./pages/Footer";

function App() {
  return (
    <>
      <Header />
      <header>
        <nav>
          <ul className="navigation">
            <li>
              <Link className="nav" to="/">
                Accueil
              </Link>
            </li>
            <li>
              <Link className="nav" to="/createCharacter">
                Créer un Personnage
              </Link>
            </li>
          </ul>
        </nav>
      </header>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/:id" element={<CharacterPage />} />
        <Route path="/createCharacter" element={<CreateCharacterPage />} />
        <Route path="/editCharacter/:id" element={<EditCharacterPage />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
