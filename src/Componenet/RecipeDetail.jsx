import React, { useContext, useEffect, useState } from "react";
import { useParams } from "react-router";
import { MyStore } from "../Context/MyContext";

const RecipeDetail = () => {
  let { name } = useParams();
  const [recipeDetail, setRecipeDetail] = useState({});

  const { recipes } = useContext(MyStore);

  let findRecipe = () => {
    let recipe = recipes.find((elem) => elem.recipeName === name);
    if (recipe) {
      setRecipeDetail(recipe);
    }
  };

  useEffect(() => {
    findRecipe();
  }, [name]);

  return (
    <div className="p-4 w-[60%]">
      <img width={400} src={recipeDetail.image} alt="" />
      <h1>Recipe name - {recipeDetail.recipeName}</h1>
      <h1>Recipe ingredients - {recipeDetail.ingridients}</h1>
      <h1>Recipe items - {recipeDetail.recipeItems}</h1>
      <h1>Cooking Time - {recipeDetail.cookingTime}</h1>

      <div>
        <p>
          Details - Lorem ipsum dolor sit amet consectetur, adipisicing elit.
          Ullam sint pariatur fugit illum ratione, quam beatae! Excepturi, quasi
          debitis veritatis reiciendis asperiores accusamus ex saepe minima cum
          quas rem dolore ipsa quos nemo vitae nostrum laudantium exercitationem
          nihil eius inventore molestias. Hic earum dicta odit!
        </p>
      </div>
    </div>
  );
};

export default RecipeDetail;