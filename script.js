const recipes = [

{
name:"Pancakes",
category:"Breakfast",
image:"https://source.unsplash.com/400x300/?pancakes",
description:"Soft fluffy pancakes."
},

{
name:"Masala Dosa",
category:"Breakfast",
image:"https://source.unsplash.com/400x300/?dosa",
description:"South Indian crispy dosa."
},

{
name:"Veg Biryani",
category:"Lunch",
image:"https://source.unsplash.com/400x300/?biryani",
description:"Spicy rice dish."
},

{
name:"Chicken Curry",
category:"Dinner",
image:"https://source.unsplash.com/400x300/?chicken-curry",
description:"Rich curry recipe."
},

{
name:"Pasta Alfredo",
category:"Dinner",
image:"https://source.unsplash.com/400x300/?pasta",
description:"Creamy pasta."
},

{
name:"Sandwich",
category:"Snacks",
image:"https://source.unsplash.com/400x300/?sandwich",
description:"Healthy sandwich."
},

{
name:"Chocolate Cake",
category:"Dessert",
image:"https://source.unsplash.com/400x300/?cake",
description:"Chocolate delight."
},

{
name:"Fruit Salad",
category:"Dessert",
image:"https://source.unsplash.com/400x300/?fruit-salad",
description:"Fresh fruits."
},

{
name:"Burger",
category:"Snacks",
image:"https://source.unsplash.com/400x300/?burger",
description:"Loaded burger."
},

{
name:"Pizza",
category:"Dinner",
image:"https://source.unsplash.com/400x300/?pizza",
description:"Cheesy pizza."
}

];

function displayRecipes(data){

const container=document.getElementById("recipeContainer");

if(!container) return;

container.innerHTML="";

data.forEach(recipe=>{

container.innerHTML+=`
<div class="col-md-4 mb-4">
<div class="card recipe-card h-100">
<img src="${recipe.image}" class="card-img-top">
<div class="card-body">
<h5>${recipe.name}</h5>
<p>${recipe.description}</p>
<span class="badge bg-warning">${recipe.category}</span>
<button class="btn btn-primary w-100 mt-3">
View Recipe
</button>
</div>
</div>
</div>
`;
});
}

function searchRecipes(){

const value=document
.getElementById("searchInput")
.value
.toLowerCase();

const filtered=recipes.filter(recipe =>
recipe.name.toLowerCase().includes(value)
);

displayRecipes(filtered);
}

function filterCategory(category){

const filtered=recipes.filter(recipe =>
recipe.category===category
);

displayRecipes(filtered);
}

document.addEventListener("DOMContentLoaded",()=>{

displayRecipes(recipes);

const btn=document.getElementById("themeBtn");

if(btn){
btn.addEventListener("click",toggleTheme);
}

if(localStorage.getItem("theme")==="dark"){
document.body.classList.add("dark-mode");
}
});

function toggleTheme(){

document.body.classList.toggle("dark-mode");

if(document.body.classList.contains("dark-mode")){
localStorage.setItem("theme","dark");
}else{
localStorage.setItem("theme","light");
}
}

function validateContactForm(){

const name=document.getElementById("name").value.trim();
const email=document.getElementById("email").value.trim();
const message=document.getElementById("message").value.trim();

const emailRegex=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if(name===""||email===""||message===""){
alert("Please fill all fields");
return false;
}

if(!emailRegex.test(email)){
alert("Enter valid email");
return false;
}

alert("Message Sent Successfully!");
return true;
}