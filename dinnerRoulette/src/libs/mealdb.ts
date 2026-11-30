import type { MealDbRaw, MealDbResponse } from "../types/mealdb";
import type { Meal, Ingredient } from "../types/meal";

const MAX_INGREDIENTS = 20;

export function normaliseMeal(raw: MealDbRaw): Meal {
  const ingredients: Ingredient[] = [];

  for (let i = 1; i <= MAX_INGREDIENTS; i++) {
    const name = raw[`strIngredient${i}`]?.trim();
    const measure = raw[`strMeasure${i}`]?.trim() ?? "";

    if (name) {
      ingredients.push({ name, measure });
    }
  }

  return {
    id: raw.idMeal,
    name: raw.strMeal,
    category: raw.strCategory,
    country: raw.strCountry,
    thumbnail: raw.strMealThumb,
    instructions: raw.strInstructions ?? "",
    ingredients,
  };
}

const BASE_URL = "https://www.themealdb.com/api/json/v1/1";

export async function fetchRandomMeal(): Promise<Meal> {
  const response = await fetch(`${BASE_URL}/random.php`);

  if (!response.ok) {
    throw new Error(`TheMealDB request failed: ${response.status}`);
  }

  const data = (await response.json()) as MealDbResponse;

  if (!data.meals || data.meals.length === 0) {
    throw new Error("No meal found in the response.");
  }

  return normaliseMeal(data.meals[0]);
}
