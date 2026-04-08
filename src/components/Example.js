import { useState } from "react";

const GoalForm = (props) => {
    const [data, setData] = useState({ goal: "", by: "" });

    const changeHandler = (event) => {
        setData({
            ...data, //* We use the spread operator here to keep the existing state values while updating only the field that changed.
            [event.target.name]: event.target.value //* It dynamically updates the specific field in the state based on which input triggered the change.
        });
    }

    const submitHandler = (event) => {
        event.preventDefault();
        props.onAdd(data);
        setData({ goal: "", by: "" });
    }

    return (
        <div className="card d-flex mx-auto" style={{ maxWidth: "30rem" }}>
            <div className="card-header text-center py-2">
                <span>My goals</span>
            </div>
            <div className="card-body">
                <form onSubmit={submitHandler} className=" d-flex flex-column">
                    <input className="form-control mb-3" name="goal" value={data.goal} onChange={changeHandler} placeholder="My goal is .." />
                    <input className="form-control mb-3" name="by" value={data.by} onChange={changeHandler} placeholder="By .." />
                    <button className="btn btn-success">Set goal</button>
                </form>
            </div>
        </div>
    );
}

const ListOfGoals = (props) => {
    return (
        <div className="border container p-5 mt-3 rounded">
            <h4 className="mb-3">List of goals</h4>
            <ol className="list-group-flush list-group">
                {
                    props.goals.map((g, index) => (
                        <li key={index} className="list-group-item">
                            <span>My goal is to {g.goal} by {g.by}</span>
                        </li>
                    ))
                }
            </ol>
        </div>
    );
}

export default function Example() {
    const [allGoals, updateAllGoals] = useState([]);

    const addGoal = (goal) => {
        updateAllGoals([...allGoals, goal]);
    }

    return (
        <div className="container py-5">
            <h3 className="pb-3">This example shows how lifting state up works in React.js</h3>
            <p>Use this card to add a goal with a deadline</p>
            <GoalForm onAdd={addGoal} />
            <ListOfGoals goals={allGoals} />
        </div>
    );
}