import { useDispatch, useSelector } from "react-redux";
import { setFiliere } from "../features/stagiaireSlice";

function FiltreFiliere() {
  const dispatch = useDispatch();

  const list = useSelector(state => state.stagiaires.list);
  const filieres = [
    "",
    ...new Set(list.map(s => s.filiere))
  ];

  return (
    <select
      className="form-select mb-3"
      onChange={e => dispatch(setFiliere(e.target.value))}
    >
      <option value="">Toutes les filières</option>
      {filieres
        .filter(f => f !== "")
        .map((f, i) => (
          <option key={i} value={f}>
            {f}
          </option>
        ))}
    </select>
  );
}

export default FiltreFiliere;
