import {useEffect,useState} from "react"

import API from "../services/api"

import RecipeCard from "../components/RecipeCard"

import AddRecipe from "../components/AddRecipe"

function Home(){

const [recipes,setRecipes]=useState([])

useEffect(()=>{

API.get("/recipes")
.then((res)=>{

setRecipes(res.data.recipes)

})

},[])

return(

<>

<AddRecipe
setRecipes={setRecipes}
/>

<div className="container">

{
recipes.map((recipe)=>(

<RecipeCard
key={recipe.id}
recipe={recipe}
/>

))
}

</div>

</>

)

}

export default Home