import React from "react";
import { NavLink } from "react-router-dom";

const Navigation = () => {
  return (
    <div className="h-15 px-10 bg-teal-500  flex justify-between items-center">
      <h1 className="text-2xl text-white font-bold">Recipes🍲</h1>
      <nav className="flex gap-5 text-xl">
        <NavLink
          className={({ isActive }) =>
            isActive ? "text-white font-bold" : "text-white/80"
          }
          to="/"
        >
          Home
        </NavLink>
        <NavLink
          className={({ isActive }) =>
            isActive ? "text-white font-bold" : "text-white/80"
          }
          to="/chef"
        >
          Chef
        </NavLink>
        <NavLink
          className={({ isActive }) =>
            isActive ? "text-white font-bold" : "text-white/80"
          }
          to="/add-recipe"
        >
          Add Recipes
        </NavLink>
      </nav>
      <div>
        <p className="text-white text-xl cursor-pointer">Sign in</p>
      </div>
    </div>
  );
};

export default Navigation;