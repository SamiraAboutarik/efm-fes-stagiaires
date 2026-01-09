import Navbar from "./components/Navbar";
import RechercheStagiaire from "./components/RechercheStagiaire";
import ListStagiaires from "./components/ListStagiaires";
import AjouterStagiaire from "./components/FormStagiaire";
import FilterFiliere from "./components/FiltreFiliere";
function App() {
  return (
    <>
      <Navbar />
      <div className="container mt-4">
        <RechercheStagiaire />
        <FilterFiliere/>
        <AjouterStagiaire />
        <hr />
        <ListStagiaires />
      </div>
    </>
  );
}

export default App;
