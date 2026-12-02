// src/hooks/useRandomMeal.ts
import { useState } from "react";
import { fetchRandomMeal } from "../libs/mealdb";
import type { Meal } from "../types/meal";

export function useRandomMeal() {
  const [meal, setMeal] = useState<Meal | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  async function spin() {
    setIsLoading(true);
    try {
      setMeal(await fetchRandomMeal());
    } finally {
      setIsLoading(false);
    }
  }

  return { meal, isLoading, spin };
}
