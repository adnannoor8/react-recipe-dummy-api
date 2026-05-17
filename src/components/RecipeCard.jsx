function RecipeCard({recipe}) {

return(

<div className="card">

<img
src={recipe.image}
alt={recipe.name}
/>

<h2>{recipe.name}</h2>

<p>
Cuisine: {recipe.cuisine}
</p>

<p>
Rating: {recipe.rating}
</p>

</div>

)

}

export default RecipeCard