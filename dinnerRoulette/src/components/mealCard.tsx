export function MealCard({ meal }: { meal: any }) {
    return (
        <div className="meal-card">
            <h2>{meal.strMeal}</h2>
            <img src={meal.strMealThumb} alt={meal.strMeal} />
            <p>{meal.strInstructions}</p>
        </div>
    );
}