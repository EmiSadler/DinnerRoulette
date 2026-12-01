import { fetchRandomMeal } from '../libs/mealdb';
import { useState } from 'react';
import type { Meal } from '../types/meal';
import { MealCard } from '../components/MealCard';
import '../css/RoulettePage.css';

export function RoulettePage() {
    const [meal, setMeal] = useState<Meal | null>(null);


async function handleSpin() {
    const newMeal = await fetchRandomMeal();
    setMeal(newMeal);
    console.log('Fetched meal:', newMeal); // Log the fetched meal for debugging
}

    return (
        <div className="roulette-page">
            <h1>Dinner Roulette</h1>
            <p>Feeling indecisive about what to cook for dinner? Let Dinner Roulette help you decide!</p>
            <button className="roulette-button" onClick={handleSpin}>
                Spin the Wheel
            </button>
            {meal && <MealCard meal={meal} />}
        </div>
    );
}