import reducer, { ajouterStagiaire } from "../features/stagiaireSlice";

test("ajouter stagiaire", () => {
  const state = reducer(undefined, ajouterStagiaire({
    nom:"Test", prenom:"User", ville:"Fes", filiere:"DEV", photo:"p.jpg"
  }));
  expect(state.list.length).toBeGreaterThan(3);
});
