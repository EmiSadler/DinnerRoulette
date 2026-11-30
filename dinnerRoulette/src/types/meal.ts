export type Ingredient = {
  name: string;
  measure: string;
};

export type Meal = {
  id: string;
  name: string;
  category: string | null;
  country: string | null;
  thumbnail: string | null;
  instructions: string;
  ingredients: Ingredient[];
};
