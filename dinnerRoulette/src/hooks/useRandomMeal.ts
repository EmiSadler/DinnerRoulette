// src/hooks/useRandomMeal.ts
import { useState } from "react";
import { fetchRandomMeal } from "../libs/mealdb";
import type { Meal } from "../types/meal";

export function useRandomMeal() {
  const [meal, setMeal] = useState<Meal | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function spin() {
    setIsLoading(true);
    setError(null);
    try {
      setMeal(await fetchRandomMeal());
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong");
    } finally {
      setIsLoading(false);
    }
  }

  return { meal, isLoading, error, spin };
}
