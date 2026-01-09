import { render, screen } from "@testing-library/react";
import ListStagiaires from "../components/ListStagiaires";
import { Provider } from "react-redux";
import { store } from "../app/store";

test("affiche la liste des stagiaires", () => {
  render(
    <Provider store={store}>
      <ListStagiaires />
    </Provider>
  );
  expect(screen.getByText(/CHAKIRI/i)).toBeInTheDocument();
});
