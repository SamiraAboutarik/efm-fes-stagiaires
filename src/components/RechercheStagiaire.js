import { useDispatch } from "react-redux";
import { setSearch } from "../features/stagiaireSlice";

function RechercheStagiaire() {
  const dispatch = useDispatch();

  return (
    <input
      className="form-control search-input mb-4"
      placeholder="🔍 Rechercher par nom"
      onChange={e => dispatch(setSearch(e.target.value))}
    />
  );
}

export default RechercheStagiaire;
