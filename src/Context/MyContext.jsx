import { createContext, useState } from "react";

export const MyStore = createContext();

export const MyContextProvider = ({ children }) => {
  const [recipes, setRecipes] = useState(
    () => JSON.parse(localStorage.getItem("recipes")) || []
  );

  const [chefs, setChefs] = useState(
    () => JSON.parse(localStorage.getItem("chefs")) || []
  );

  return (
    <MyStore.Provider value={{ recipes, setRecipes, chefs, setChefs }}>
      {children}
    </MyStore.Provider>
  );
};