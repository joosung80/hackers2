import { recipes } from "./recipes.js";

class RecipeApp {
    constructor() {
        this.recipes = recipes;
        this.filteredRecipes = recipes;
        this.searchInput = document.getElementById("search");
        this.searchClear = document.getElementById("search-clear");
        this.recipesContainer = document.getElementById("recipes");
        this.recipesCount = document.getElementById("recipes-count");
        this.noResults = document.getElementById("no-results");
        
        this.init();
    }

    init() {
        this.renderRecipes(this.recipes);
        this.updateRecipesCount(this.recipes.length);
        this.setupEventListeners();
        this.addLoadingAnimation();
    }

    setupEventListeners() {
        // 검색 입력 이벤트
        this.searchInput.addEventListener("input", this.debounce((e) => {
            this.handleSearch(e.target.value);
        }, 300));

        // 검색 초기화 버튼
        this.searchClear.addEventListener("click", () => {
            this.clearSearch();
        });

        // 키보드 단축키
        document.addEventListener("keydown", (e) => {
            if (e.ctrlKey && e.key === "k") {
                e.preventDefault();
                this.searchInput.focus();
            }
            if (e.key === "Escape" && document.activeElement === this.searchInput) {
                this.clearSearch();
            }
        });
    }

    handleSearch(searchValue) {
        const trimmedValue = searchValue.trim();
        
        // 검색 초기화 버튼 표시/숨김
        this.searchClear.style.display = trimmedValue ? "flex" : "none";
        
        if (!trimmedValue) {
            this.filteredRecipes = this.recipes;
        } else {
            this.filteredRecipes = this.recipes.filter(recipe => 
                recipe.title.toLowerCase().includes(trimmedValue.toLowerCase()) ||
                recipe.ingredients.some(ingredient => 
                    ingredient.toLowerCase().includes(trimmedValue.toLowerCase())
                )
            );
        }
        
        this.renderRecipes(this.filteredRecipes);
        this.updateRecipesCount(this.filteredRecipes.length);
        this.toggleNoResults(this.filteredRecipes.length === 0);
    }

    clearSearch() {
        this.searchInput.value = "";
        this.searchClear.style.display = "none";
        this.filteredRecipes = this.recipes;
        this.renderRecipes(this.recipes);
        this.updateRecipesCount(this.recipes.length);
        this.toggleNoResults(false);
        this.searchInput.focus();
    }

    renderRecipes(recipesToRender) {
        this.recipesContainer.innerHTML = "";
        
        if (recipesToRender.length === 0) {
            return;
        }

        recipesToRender.forEach((recipe, index) => {
            const recipeElement = this.createRecipeCard(recipe, index);
            this.recipesContainer.appendChild(recipeElement);
        });

        // 카드 애니메이션
        this.animateCards();
    }

    createRecipeCard(recipe, index) {
        const recipeElement = document.createElement("div");
        recipeElement.className = "recipe-card";
        recipeElement.style.animationDelay = `${index * 0.1}s`;
        
        // instructions가 배열인지 문자열인지 확인
        const instructionsText = Array.isArray(recipe.instructions) 
            ? recipe.instructions.join(" ") 
            : recipe.instructions;

        recipeElement.innerHTML = `
            <div class="recipe-image" style="background-image: url('${recipe.image}')"></div>
            <div class="recipe-content">
                <div class="recipe-header">
                    <h3 class="recipe-title">${recipe.title}</h3>
                    <div class="recipe-duration">${recipe.duration}</div>
                </div>
                
                <div class="nutrition-grid">
                    <div class="nutrition-item">
                        <span class="nutrition-value">${recipe.nutritions.calories}</span>
                        <span class="nutrition-label">칼로리</span>
                    </div>
                    <div class="nutrition-item">
                        <span class="nutrition-value">${recipe.nutritions.protein}</span>
                        <span class="nutrition-label">단백질</span>
                    </div>
                    <div class="nutrition-item">
                        <span class="nutrition-value">${recipe.nutritions.fat}</span>
                        <span class="nutrition-label">지방</span>
                    </div>
                    <div class="nutrition-item">
                        <span class="nutrition-value">${recipe.nutritions.carbohydrates}</span>
                        <span class="nutrition-label">탄수화물</span>
                    </div>
                </div>

                <div class="recipe-instructions">
                    <h4 class="instructions-title">조리법</h4>
                    <p class="instructions-text">${instructionsText}</p>
                </div>

                <div class="ingredients-section">
                    <h4 class="ingredients-title">재료 (${recipe.ingredients.length}개)</h4>
                    <ul class="ingredients-list">
                        ${recipe.ingredients.map(ingredient => 
                            `<li class="ingredient-item">${ingredient}</li>`
                        ).join("")}
                    </ul>
                </div>
            </div>
        `;

        // 카드 클릭 이벤트 (향후 상세 보기 기능을 위해)
        recipeElement.addEventListener("click", () => {
            this.handleRecipeClick(recipe);
        });

        return recipeElement;
    }

    handleRecipeClick(recipe) {
        // 카드 클릭 시 부드러운 스크롤 효과
        const card = event.currentTarget;
        card.style.transform = "scale(0.98)";
        setTimeout(() => {
            card.style.transform = "";
        }, 150);
        
        // 향후 모달이나 상세 페이지 구현 가능
        console.log("Recipe clicked:", recipe.title);
    }

    updateRecipesCount(count) {
        this.recipesCount.textContent = `${count}개의 레시피`;
    }

    toggleNoResults(show) {
        this.noResults.style.display = show ? "block" : "none";
        this.recipesContainer.style.display = show ? "none" : "grid";
    }

    animateCards() {
        const cards = this.recipesContainer.querySelectorAll(".recipe-card");
        cards.forEach((card, index) => {
            card.style.opacity = "0";
            card.style.transform = "translateY(20px)";
            
            setTimeout(() => {
                card.style.transition = "all 0.5s ease";
                card.style.opacity = "1";
                card.style.transform = "translateY(0)";
            }, index * 100);
        });
    }

    addLoadingAnimation() {
        // 초기 로딩 시 애니메이션
        this.recipesContainer.style.opacity = "0";
        setTimeout(() => {
            this.recipesContainer.style.transition = "opacity 0.5s ease";
            this.recipesContainer.style.opacity = "1";
        }, 100);
    }

    // 디바운스 함수 - 검색 성능 최적화
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }
}

// 앱 초기화
document.addEventListener("DOMContentLoaded", () => {
    new RecipeApp();
});

// 성능 모니터링
if ('performance' in window) {
    window.addEventListener('load', () => {
        const loadTime = performance.now();
        console.log(`앱 로딩 시간: ${Math.round(loadTime)}ms`);
    });
}