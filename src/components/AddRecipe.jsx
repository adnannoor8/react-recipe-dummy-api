import {useState} from "react";

function AddRecipe({setRecipes}){

const [name,setName]=useState("");

const addRecipe=()=>{

if(!name) return;

const newRecipe={

id:Date.now(),

name:name,

image:"https://cdn.dummyjson.com/recipe-images/1.webp",

cuisine:"Custom",

rating:"5"

};

setRecipes(prev=>[newRecipe,...prev])

setName("")

}

return(

<div className="addBox">

<input
type="text"
placeholder="Add recipe"
value={name}
onChange={(e)=>
setName(e.target.value)
}
/>

<button
onClick={addRecipe}
>
Add
</button>

</div>

)

}

export default AddRecipe