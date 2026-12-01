import { Link, Route, Routes } from "react-router";
import "./css/App.css";
import HomePage from "./pages/HomePage";
import CharacterPage from "./pages/CharacterPage";
import CreateCharacterPage from "./pages/CreateCharacterPage";
import Header from "./pages/Header";
import Footer from "./pages/Footer";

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
      <Header />
      <nav>
        <ul>
          <li>
            <Link className="retour" to="/">
              Back to la maison !
            </Link>
          </li>
        </ul>
      </nav>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/:id" element={<CharacterPage />} />
        <Route path="/createCharacter" element={<CreateCharacterPage />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
