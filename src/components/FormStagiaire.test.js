import { render, screen } from "@testing-library/react";
import FormStagiaire from "../components/FormStagiaire";
import { Provider } from "react-redux";
import { store } from "../app/store";

test("affiche le formulaire", () => {
  render(
    <Provider store={store}>
      <FormStagiaire />
    </Provider>
  );
expect(
  screen.getByRole('button', { name: /ajouter/i })
).toBeInTheDocument();
});
