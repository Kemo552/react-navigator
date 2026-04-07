import { Link } from "react-router-dom";

function Info() {
    return (
        <div className="p-5">
            <div className="justify-content-between navbar">
                <h2>About this lesson: <span className="text-primary">/use_reducer</span> branch</h2>
                <p className="code"><span className="text-light">terminal></span> git checkout <span className="text-warning">use_reducer</span></p>
            </div>
            <hr></hr>
            <div className="container mt-5">
                <h3 className="mb-5">This branch is created to understand <span className="text-bg-success fw-bold px-1 fst-italic">useReducer()</span> hook in React.js</h3>
                <ul className="d-grid gap-5">
                    <li>
                        <h3>What is useReducer() hook and why do we use it?</h3>
                        <p>
                            useReducer() hook is a state management hook in React that’s used as an alternative to useState()—especially when your state logic becomes complex.
                            It lets you manage state using a reducer function, similar to how state is handled in Redux.
                        </p>
                        <p>We use useReducer() hook for:</p>
                        <ul>
                            <li>Reducer function – defines how state changes
                            </li>
                            <li>
                                Initial state
                            </li>
                        </ul>
                        <hr></hr>
                    </li>
                    <li>
                        <h3>How does useReducer() actually work?</h3>
                        <p>
                            <span className="fw-bold mx-1">useReducer()</span>
                            provides a structured way to handle state transitions by using a reducer
                            function that determines how state changes in response to actions, making
                            it ideal for managing complex or interdependent state.
                        </p>
                        <p>
                            <span className="fw-bold">To better understand</span> how it works, this example demonstrates
                            managing a balance where actions like "buy" and "sell" update the state through a reducer function.
                        </p>
                        <hr></hr>
                        <h3>How can we implement this thing?</h3>
                        <ul className="d-grid gap-4 list-unstyled">
                            <li>
                                <h5>I have created an <span className="text-success fw-bold">{"<Example />"}</span> inside components folder</h5>
                                <p>First, we need to define a reducer function to manage the balance:</p>
                                <p className="code">
                                    <p className="mb-0">const <span className="text-warning">reducer</span>{" = ("} <span className="bg-info text-white">action</span>, <span className="bg-danger">state</span>{") => {"}</p>
                                    <p className="mb-0 ps-3">
                                        <p className="mb-0">if(<span className="bg-info text-white">action</span>.type === "buy") {"{"} return {"{"} money: <span className="bg-danger text-white">state</span>.money - 10 }</p>
                                        <p className="mb-0">if(<span className="bg-info text-white">action</span>.type === "sell") {"{"} return {"{"} money: <span className="bg-danger text-white">state</span>.money + 10 }</p>
                                        <p className="mb-0">return <span className="bg-danger text-white">state</span></p>
                                    </p>
                                    <p>)}</p>
                                </p>
                                <p>
                                    Now, we define an <span className="text-success fw-bold">initial</span> state with initial value <span className="fw-bold">money: 100</span>.
                                </p>
                                <p>
                                    Then we define <span className="text-success fw-bold">useReducer()</span> hook to handle balance operations.
                                </p>
                                <p className="code">
                                    <p className="mb-0">const <span className="text-warning">Example</span>{" = () => {"}</p>
                                    <p className="mb-0 ps-3">
                                        <p className="mb-0">const <span className="bg-danger text-white">initial</span> ={"{ money: 100 };"}</p>
                                        <p className="mb-0">const [<span className="fw-bold text-danger">state</span>, <span className="bg-warning text-dark fw-bold">dispatch</span>] = useReducer(<span className="fw-bold text-warning">reducer</span>, <span className="bg-danger text-white">initial</span>)</p>
                                        <p>...</p>
                                        <p className="mb-0">return (</p>
                                        <p className="ps-3 mb-0">
                                            <p className="mb-0">{"<span>"} {"{"} <span className="fw-bold text-danger">state</span>.money {"}"} {"</span>"}</p>
                                            <p className="mb-0">{"<button "} onClick={"{ () => "}<span className="text-warning">dispatch</span>({"{ type: 'buy'}"}){"}"}>buy{"</button>"}</p>
                                            <p className="mb-0">{"<button "} onClick={"{ () => "}<span className="text-warning">dispatch</span>({"{ type: 'sell'}"}){"}"}>sell{"</button>"}</p>
                                        </p>
                                    </p>
                                    <p>)}</p>
                                    <p className="mt-2 border-top pt-2">Visit this page to see the result: <Link className='btn btn-success' to="/example">Example</Link></p>
                                </p>
                            </li>
                        </ul>
                    </li>
                </ul>
                <p>And that’s all!</p>
            </div>
        </div>
    );
}
export default Info;