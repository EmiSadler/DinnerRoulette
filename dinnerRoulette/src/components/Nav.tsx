import { NavLink } from "react-router";
import "../css/Nav.css";

export function Nav() {
    return (
        <nav className="nav">
            <NavLink to="/" end>Roulette</NavLink>
            <NavLink to="/plan">Meal Plan</NavLink>
        </nav>
    );
}
