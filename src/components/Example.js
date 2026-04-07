import { useReducer } from "react";

const reducer = (state, action) => {
    if (action.type === 'buy')
        return { money: state.money - 10 };
    if (action.type === 'sell')
        return { money: state.money + 10 };
    return state;
}

export default function Example() {
    const initial = { money: 100 };
    const [state, dispatch] = useReducer(reducer, initial);

    return (
        <div className="container py-5">
            <h3 className="pb-3">This example shows how does useReducer() work in React.js</h3>
            <p>Click "sell" button to increase balance by $10, or "buy" to decrease</p>
            <div className="card mx-auto p-5" style={{ maxWidth: "25rem" }}>
                <div className="card-title">
                    <span>Current balance:</span>
                </div>
                <div className="card-body">
                    <span className="form-control">${state.money}</span>
                    <div className="btn-group d-flex gap-2 mt-2 justify-content-between">
                        <button onClick={() => dispatch({ type: 'buy' })} className="btn btn-danger rounded">Buy items</button>
                        <button onClick={() => dispatch({ type: 'sell' })} className="btn btn-success rounded">Sell items</button>
                    </div>
                </div>
            </div>
        </div>
    );
}