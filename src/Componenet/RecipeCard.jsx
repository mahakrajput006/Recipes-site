import React from "react";
import { useNavigate } from "react-router";

const RecipeCard = ({ elem }) => {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/recipe/detail/${elem.recipeName}` )}
      className="w-[30%] h-[40%] p-4 rounded-xl border border-gray-300 shadow-xl flex flex-col gap-4"
    >
      <div className="h-[70%] w-full overflow-hidden rounded-xl">
        <img className="h-full w-full object-center" src={elem.image} alt="" />
      </div>
      <div className="flex flex-col gap-2">
        <h1 className="text-xl font-bold capitalize">{elem.recipeName}</h1>
        <p className="text-gray-500">{elem.ingredients}</p>
        <p className="text-gray-500">{elem.recipeItems}</p>
        <p>{elem.cookingTime}mins</p>
      </div>
    </div>
  );
};

export default RecipeCard;