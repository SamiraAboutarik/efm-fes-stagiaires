import { useDispatch, useSelector } from "react-redux";
import {
  ajouterStagiaire,
  modifierStagiaire,
  setSelected
} from "../features/stagiaireSlice";
import { useEffect, useState } from "react";

function FormStagiaire() {
  const dispatch = useDispatch();
  const selected = useSelector(state => state.stagiaires.selected);

  const villes = ["Fes", "Meknes", "Tanger", "Casablanca", "Rabat"];
  const filieres = [
    "Web Full Stack",
    "Web Designer",
    "Dev Mobile",
    "Data"
    
  ];

  const [form, setForm] = useState({
    nom: "",
    prenom: "",
    ville: "",
    filiere: "",
    photo: ""
  });

  useEffect(() => {
    if (selected) setForm(selected);
  }, [selected]);

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = e => {
    e.preventDefault();

    selected
      ? dispatch(modifierStagiaire(form))
      : dispatch(ajouterStagiaire(form));

    dispatch(setSelected(null));

    setForm({
      nom: "",
      prenom: "",
      ville: "",
      filiere: "",
      photo: ""
    });
  };

  return (
    <form onSubmit={handleSubmit} className="form-blue mb-4">

      <h5 className="text-primary mb-3">
        {selected ? "✏ Modifier Stagiaire" : "➕ Ajouter Stagiaire"}
      </h5>

      <input
        className="form-control mb-2"
        name="nom"
        placeholder="Nom"
        value={form.nom}
        onChange={handleChange}
        required
      />

      <input
        className="form-control mb-2"
        name="prenom"
        placeholder="Prénom"
        value={form.prenom}
        onChange={handleChange}
        required
      />

      <select
        className="form-select mb-2"
        name="ville"
        value={form.ville}
        onChange={handleChange}
        required
      >
        <option value="">-- Choisir une ville --</option>
        {villes.map(v => (
          <option key={v} value={v}>{v}</option>
        ))}
      </select>

      <select
        className="form-select mb-2"
        name="filiere"
        value={form.filiere}
        onChange={handleChange}
        required
      >
        <option value="">-- Choisir une filière --</option>
        {filieres.map(f => (
          <option key={f} value={f}>{f}</option>
        ))}
      </select>

      <input
        className="form-control mb-3"
        name="photo"
        placeholder="Photo"
        value={form.photo}
        onChange={handleChange}
      />

      <button className="btn btn-primary w-100">
        {selected ? "Modifier" : "Ajouter"}
      </button>

    </form>
  );
}

export default FormStagiaire;
