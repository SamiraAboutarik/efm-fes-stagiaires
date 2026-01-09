import { createSlice } from "@reduxjs/toolkit";
import stagiairesData from "../data/stagiaires";
const initialState = {
  list: stagiairesData,
  search: "",
  filiere: "",
  selected: null
};

const stagiaireSlice = createSlice({
  name: "stagiaires",
  initialState,
  reducers: {
    ajouterStagiaire: (state, action) => {
      state.list.push({ id: Date.now(), ...action.payload });
    },
    supprimerStagiaire: (state, action) => {
      state.list = state.list.filter(s => s.id !== action.payload);
    },
    modifierStagiaire: (state, action) => {
      const index = state.list.findIndex(s => s.id === action.payload.id);
      state.list[index] = action.payload;
    },
    setSearch: (state, action) => {
      state.search = action.payload;
    },
    setFiliere: (state, action) => {
      state.filiere = action.payload;
    },
    setSelected: (state, action) => {
      state.selected = action.payload;
    }
  }
});

export const {
  ajouterStagiaire,
  supprimerStagiaire,
  modifierStagiaire,
  setSearch,
  setFiliere,
  setSelected
} = stagiaireSlice.actions;

export default stagiaireSlice.reducer;
