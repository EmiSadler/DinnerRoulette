import type { Meal } from "../types/meal";
import "../css/MealCard.css";

export function MealCard({ meal }: { meal: Meal }) {
    return (
        <div className="meal-card">
            <h2>{meal.name} - {meal.category} - {meal.country}</h2>
            {meal.thumbnail && <img src={meal.thumbnail} alt={meal.name} />}
            <ul className="ingredients-list">
                {meal.ingredients.map((ingredient, index) => (
                    <li key={index}>
                        {ingredient.name} - {ingredient.measure}
                    </li>
                ))}
            </ul>
            <p>{meal.instructions}</p>
        </div>
    );
}