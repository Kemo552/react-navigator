import { useMealsContext } from "../context/MealsContext"

export const MealsList = () => {
    const { meals } = useMealsContext();

    return (
        <div className="card">
            <div className="card-header">List of meals for today</div>
            <div className="card-body">
                <ul className="list-group">
                    {
                        meals.map((meal, index) => (
                            <li className="list-group-item" key={index}>
                                <span className="border-end pe-3">{index + 1}</span>
                                <span className="ps-3">{meal}</span>
                            </li>
                        ))
                    }
                </ul>
            </div>
        </div>
    );
}