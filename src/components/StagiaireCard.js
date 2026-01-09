import { useDispatch } from "react-redux";
import {
  supprimerStagiaire,
  setSelected
} from "../features/stagiaireSlice";

function StagiaireCard({ stagiaire }) {
  const dispatch = useDispatch();

  return (
    <div className="col-md-3 mb-4">
      <div className="card stagiaire-card h-100">

        <img
          src={stagiaire.photo}
          className="card-img-top stagiaire-img"
          alt={stagiaire.nom}
        />

        <div className="card-body text-center">
          <h6>{stagiaire.nom} {stagiaire.prenom}</h6>

          <span className="badge bg-primary">
            {stagiaire.filiere}
          </span>

          <p className="text-muted">📍{stagiaire.ville}</p>

          <div className="d-flex gap-2 mt-3">
            <button
              className="btn btn-outline-primary btn-sm w-50"
              onClick={() => dispatch(setSelected(stagiaire))}
            >
              ✏ Edit
            </button>

            <button
              className="btn btn-outline-danger btn-sm w-50"
              onClick={() => dispatch(supprimerStagiaire(stagiaire.id))}
            >
              🗑 Supprimer
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default StagiaireCard;
