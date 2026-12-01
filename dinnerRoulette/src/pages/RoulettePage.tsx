import { fetchRandomMeal } from '../libs/mealdb';
import { useState } from 'react';
import type { Meal } from '../types/meal';
import { MealCard } from '../components/MealCard';
import '../css/RoulettePage.css';

export function RoulettePage() {
    const [meal, setMeal] = useState<Meal | null>(null);
    const [isLoading, setIsLoading] = useState(false);


async function handleSpin() {
    setIsLoading(true);
    try {
        const newMeal = await fetchRandomMeal();
        setMeal(newMeal);
    } finally {
        setIsLoading(false);
    }
}

    return (
        <div className="roulette-page">
            <h1>Dinner Roulette</h1>
            <p>Feeling indecisive about what to cook for dinner? Let Dinner Roulette help you decide!</p>
            <button className="roulette-button" onClick={handleSpin} disabled={isLoading}>
                {isLoading ? 'Spinning...' : 'Spin the Wheel'}
            </button>
            {meal && <MealCard meal={meal} />}
        </div>
    );
}