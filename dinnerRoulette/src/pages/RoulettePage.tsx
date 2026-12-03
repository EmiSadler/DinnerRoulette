import { MealCard } from '../components/MealCard';
import '../css/RoulettePage.css';
import { useRandomMeal } from '../hooks/useRandomMeal';

export function RoulettePage() {
  const { meal, isLoading, error, spin } = useRandomMeal();

  return (
        <div className="roulette-page">
            <h1>Dinner Roulette</h1>
            <p>Feeling indecisive about what to cook for dinner? Let Dinner Roulette help you decide!</p>
            <button className="roulette-button" onClick={spin} disabled={isLoading}>
                {isLoading ? 'Spinning...' : 'Spin the Wheel'}
            </button>
            {error && <p className="roulette-error" role="alert">{error}</p>}
            {meal && <MealCard meal={meal} />}
        </div>
    );
}