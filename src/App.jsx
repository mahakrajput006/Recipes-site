import React from "react";
import Navigation from "./Router/Navigation";
import AppRouter from "./Router/AppRouter";

const App = () => {
  return (
    <div className="min-h-screen w-full">
      <Navigation />
      <AppRouter />
    </div>
  );
};

export default App;
