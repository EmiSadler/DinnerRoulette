import { fetchRandomMeal } from '../libs/mealdb';


export function RoulettePage() {

async function handleSpin() {
    const meal = await fetchRandomMeal();
    console.log('Random meal:', meal);
}

    return (
        <div className="roulette-page">
            <h1>Dinner Roulette</h1>
            <p>Feeling indecisive about what to cook for dinner? Let Dinner Roulette help you decide!</p>
            <button className="roulette-button" onClick={handleSpin}>
                Spin the Wheel
            </button>
        </div>
    );
}