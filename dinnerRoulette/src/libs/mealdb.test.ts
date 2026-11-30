import { describe, it, expect } from "vitest";
import { normaliseMeal } from "./mealdb";
import fixture from "./__fixtures__/meal.json";
import fixtureWithGaps from "./__fixtures__/meal-with-gaps.json";

describe("normaliseMeal", () => {
  it("maps the basic fields", () => {
    const meal = normaliseMeal(fixture);

    expect(meal.id).toBe("53120");
    expect(meal.name).toBe("Æbleskiver");
    expect(meal.category).toBe("Dessert");
  });

  it("collects non-empty ingredients and trims them", () => {
    const meal = normaliseMeal(fixture);

    expect(meal.ingredients).toHaveLength(10);
    expect(meal.ingredients[0]).toEqual({ name: "Flour", measure: "2 cups" });
    expect(meal.ingredients[9]).toEqual({
      name: "Raspberry Jam",
      measure: "1 scoop",
    });
  });

  it("skips empty ingredient slots, including gaps mid-list", () => {
    const meal = normaliseMeal(fixtureWithGaps);

    expect(meal.ingredients).toEqual([
      { name: "Flour", measure: "2 cups" },
      { name: "Salt", measure: "1 tsp" },
    ]);
  });
});
