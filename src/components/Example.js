import { useState } from "react";

export default function Example() {
    const [counter, setCounter] = useState(0);

    const increaseCounter = (counter) => {
        setCounter((counter) => counter + 1);
    }

    const decreaseCounter = (counter) => {
        setCounter((counter) => counter - 1);
    }

    return (
        <div className="container py-5">
            <h3 className="pb-3">This example shows how useState() hook works in React.js</h3>
            <p>We use useState hook here to control <span className="fw-bold">counter</span> value, click on the following button to see action.</p>
            <div className="card d-flex mx-auto text-center shadow" style={{ maxWidth: "16rem" }}>
                <div className="card-header">
                    <h4>Use State Example</h4>
                </div>
                <div className="card-body">
                    <label className="fs-5">Counter</label>
                    <span className="form-control">{counter}</span>
                </div>
                <div className="card-footer">
                    <div className="btn-group-md">
                        <button className="btn btn-success" onClick={increaseCounter}>Increase</button>
                        &nbsp;
                        <button className="btn btn-danger" onClick={decreaseCounter}>Decrease</button>
                    </div>
                </div>
            </div>
        </div >
    );
}