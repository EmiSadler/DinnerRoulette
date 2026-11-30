export type MealDbRaw = {
  idMeal: string;
  strMeal: string;
  strCategory: string | null;
  strCountry: string | null;
  strInstructions: string | null;
  strMealThumb: string | null;
  [key: `strIngredient${number}`]: string | null;
  [key: `strMeasure${number}`]: string | null;
};

export type MealDbResponse = {
  meals: MealDbRaw[] | null;
};
