import { useSelector } from "react-redux";
import StagiaireCard from "./StagiaireCard";

function ListStagiaires() {
  const { list, search, filiere } = useSelector(
    state => state.stagiaires
  );

  const filtered = list.filter(s => {
    const matchSearch =
      s.nom.toLowerCase().includes(search.toLowerCase()) ||
      s.prenom.toLowerCase().includes(search.toLowerCase());

    const matchFiliere =
      filiere === "" || s.filiere === filiere;

    return matchSearch && matchFiliere;
  });

  return (
    <div className="row">
      {filtered.map(s => (
        <StagiaireCard key={s.id} stagiaire={s} />
      ))}
    </div>
  );
}

export default ListStagiaires;
