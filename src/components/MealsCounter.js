import { useMealsContext } from "../context/MealsContext"

export const MealsCounter = () => {
    const { meals } = useMealsContext();

    return (
        <p className="alert alert-warning">
            Number of meals for today: <span className="fw-bold">{meals.length} meals</span>
        </p>
    );
}