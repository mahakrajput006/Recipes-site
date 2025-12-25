import React from 'react'
import {BrowserRouter, Routes , Route } from "react-router-dom";
import Home from '../Componenet/Home'
import RecipeDetail from '../Componenet/RecipeDetail'
import Chef from '../Componenet/Chef'
import AddChef from '../Componenet/AddChef'
import AddRecipes from '../Componenet/AddRecipes'




const AppRouter = () => {
  return (
    <div>
        <Routes>
            <Route path ="/" element={<Home/>}/>
            <Route path ="/chef" element={<Chef/>}/>
            <Route path ="/add-recipe" element={<AddRecipes/>}/>
            <Route path ="/recipe/details/:name" element={<RecipeDetail/>}/>
            <Route path ="/add-chef" element={<AddChef/>}/>
        </Routes>
    </div>
  )
}

export default AppRouter