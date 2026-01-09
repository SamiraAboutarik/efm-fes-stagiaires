import { render, screen } from "@testing-library/react";
import StagiaireCard from "../components/StagiaireCard";
import { Provider } from "react-redux";
import { store } from "../app/store";

test("affiche un stagiaire", () => {
  render(
    <Provider store={store}>
      <StagiaireCard stagiaire={{ id:1, nom:"Test", prenom:"User", ville:"Fes", filiere:"DEV", photo:"photo1.jpg" }} />
    </Provider>
  );
  expect(screen.getByText(/Test User/i)).toBeInTheDocument();
});
