import { recipes } from "./recipes.js";

const recipesContainer = document.getElementById("recipes");

recipes.forEach(recipe => {
    const recipeElement = document.createElement("div");
    recipeElement.innerHTML = `
        <h2>${recipe.title}</h2>
        <p>${recipe.duration}</p>
        <p>${recipe.nutritions.calories} calories</p>
        <p>${recipe.nutritions.protein} protein</p>
        <p>${recipe.nutritions.fat} fat</p>
        <p>${recipe.nutritions.carbohydrates} carbohydrates</p>
        <p>${recipe.instructions}</p>
        <ul>
            ${recipe.ingredients.map(ingredient => `<li>${ingredient}</li>`).join("")}
        </ul>
    `;
    recipesContainer.appendChild(recipeElement);
});

const searchInput = document.getElementById("search");

searchInput.addEventListener("input", (e) => {
    const searchValue = e.target.value.toLowerCase();
    const filteredRecipes = recipes.filter(recipe => recipe.title.toLowerCase().includes(searchValue));
    recipesContainer.innerHTML = "";
    filteredRecipes.forEach(recipe => {
        const recipeElement = document.createElement("div");
        recipeElement.innerHTML = `
            <h2>${recipe.title}</h2>
            <p>${recipe.duration}</p>
            <p>${recipe.nutritions.calories} calories</p>
            <p>${recipe.nutritions.protein} protein</p>
            <p>${recipe.nutritions.fat} fat</p>
            <p>${recipe.nutritions.carbohydrates} carbohydrates</p>
            <p>${recipe.instructions}</p>
            <ul>
                ${recipe.ingredients.map(ingredient => `<li>${ingredient}</li>`).join("")}
            </ul>
        `;
        recipesContainer.appendChild(recipeElement);
    });
});