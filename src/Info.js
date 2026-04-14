import { Link } from "react-router-dom";
import CodeBlock from "./components/CodeBlock";

function Info() {
    return (
        <div className="p-5">
            <div className="justify-content-between navbar">
                <h2>About this lesson: <span className="text-primary">/lift_state_up</span> branch</h2>
                <CodeBlock code="git checkout lift_state_up" braces="cmd" />
            </div>
            <hr></hr>
            <div className="container mt-5">
                <h3 className="mb-5">This branch is created to understand <span className="text-bg-success fw-bold px-1 fst-italic">Lifting state up</span> hook in React.js</h3>
                <ul className="d-grid gap-5">
                    <li>
                        <h3>What is lifting state up and why do we use it?</h3>
                        <p>If multiple components need the same data, move the state to their closest common parent and pass it down as props. This is “lifting state up.”</p>
                        <p>We lift state up because:</p>
                        <ul>
                            <li><b>Single source of truth:</b> Only one component owns the state, making the app predictable.</li>
                            <li><b>Data consistency:</b> Child components don’t get out of sync with each other.</li>
                            <li><b>Simpler communication:</b> Instead of children talking to each other directly, they communicate via the parent.</li>
                            <li><b>Easier debugging:</b> Since the state lives in one place, tracking changes is straightforward.</li>
                        </ul>
                        <hr></hr>
                    </li>
                    <li>
                        <h3 className="mb-3">How does Lifting state up actually work?</h3>
                        <p>
                            Sometimes, two or more components need to share the same piece of state. For example:
                            <ul className="list-group">
                                <li className="list-group-item">You have a <b>TemperatureInput</b> component and another <b>BoilingVerdict</b> component.</li>
                                <li className="list-group-item">Both need to know the current temperature.</li>
                            </ul>
                        </p>
                        <p>
                            Instead of having separate state in each component (which could get out of sync), React suggests <b>lifting the state up</b> to their closest common ancestor.
                            In other words: move the state from a child component to its parent so that the parent manages it and passes it down as props.</p>
                        <p>
                            <span className="fw-bold">To better understand</span> how it works, this example demonstrates how to lift state up in React.js.
                            Use the form to enter a goal and a deadline, then click "Set goal" to add it. The parent component keeps track of all goals,
                            and the list updates automatically, showing how multiple components can share and display the same state.
                        </p>
                        <hr></hr>
                        <h3>How can we implement this thing?</h3>
                        <ul className="d-grid gap-4 list-unstyled">
                            <li>
                                <h5>I have created an <span className="text-success fw-bold">{"<Example />"}</span> inside components folder</h5>
                                <p>First, we need to define a form to handle the inputs:</p>
                                <p className="code">
                                    <p className="mb-0">const <span className="text-warning">GoalForm</span>{" = ("}<span className="text-info">props</span>{") => {"}</p>
                                    <p className="mb-0 ps-3">
                                        <p className="mb-0">const[<span className="bg-success fw-bold text-white">data</span>, <span className="fw-bold text-success">setData</span>)] = useState({"{"}goal: "", by: ""{"}"})</p>
                                        <p>...</p>
                                        <p className="mb-0">const <span className="bg-warning text-dark">changeHandler</span>{" = (event) => {"}</p>
                                        <p className="mb-0 ps-3">
                                            <p className="mb-0">
                                                <span className="text-success fw-bold">setData</span>({"{"}
                                                <p className="mb-0">
                                                    ...<span className="bg-success fw-bold text-white">data</span> <span style={{ color: "#b1b1b1" }}>{"// to keep the existing state values while updating only the field that changed."}</span>
                                                </p>
                                                <p className="mb-0">
                                                    [event.target.name]: event.target.value <span style={{ color: "#b1b1b1" }}>{"// dynamically updates the specific field in the state based on which input triggered the change."}</span>
                                                </p>
                                                {"});"}
                                            </p>
                                        </p>
                                        <p>{"}"}</p>
                                        <p className="mb-0">const <span className="bg-info text-dark">submitHandler</span>{" = (event) => {"}</p>
                                        <p className="mb-0 ps-3">
                                            <p className="mb-0">event.preventDefault();</p>
                                            <p className="mb-0"><span className="text-info">props</span>.<i><b>onAdd</b></i>(<span className="bg-success fw-bold text-white">data</span>);</p>
                                            <p className="mb-0">
                                                <span className="text-success fw-bold">setData</span>({"{goal: '', by:''}"});
                                            </p>
                                        </p>
                                        <p>{"}"}</p>
                                        <p className="mb-0">return (</p>
                                        <p className="ps-3 mb-0">
                                            <p className="mb-0">{"<form "} onSubmit={"{"}<span className="bg-info text-dark">submitHandler</span>{"}>"}</p>
                                            <p className="mb-0 ps-3">
                                                <p className="mb-0">{"<input "}name="goal" value={"{"}<span className="bg-success text-white fw-bold">data</span>.goal{"}"} onChange={"{"}<span className="bg-warning text-dark">changeHandler</span>{"} />"}</p>
                                                <p className="mb-0">{"<input "}name="by" value={"{"}<span className="bg-success text-white fw-bold">data</span>.by{"}"} onChange={"{"}<span className="bg-warning text-dark">changeHandler</span>{"} />"}</p>
                                                <p className="mb-0">{"<button>"}Set goal{"</button>"}</p>
                                            </p>
                                            <p className="mb-0">{"</form>"}</p>
                                        </p>
                                        <p>);</p>
                                    </p>
                                    <p>{"}"}</p>
                                </p>
                                <p>
                                    Now, we define a list for submitted goals.
                                </p>
                                <p className="code">
                                    <p className="mb-0">const <span className="text-warning">ListOfGoals</span>{" = ("}<span className="text-info">props</span>{") => {"}</p>
                                    <p className="mb-0 ps-3">
                                        <p className="mb-0">return (</p>
                                        <p className="ps-3 mb-0">
                                            <p className="mb-0">{"<ol>"}</p>
                                            <p className="mb-0 ps-3">
                                                <p className="mb-0">{"{"}</p>
                                                <p className="mb-0 ps-3">
                                                    <p className="mb-0"><span className="text-info">props</span>.<i><b>goals</b></i>.map((<span className="bg-success text-white fw-bold">g</span>, index) {"=> ("}</p>
                                                    <p className="mb-0 ps-3">
                                                        <p className="mb-0">{"<li "} key={"{index}"} value={"{"}<span className="bg-success text-white fw-bold">g</span>.goal{"}>"}</p>
                                                        <p className="mb-0 ps-3">{"<span>"}My goal is to {"{"}<span className="bg-success text-white fw-bold">g</span>.goal{"}"} by {"{"}<span className="bg-success text-white fw-bold">g</span>.by{"}"}{"</span>"}</p>
                                                        <p className="mb-0">{"</li>"}</p>
                                                    </p>
                                                    <p className="mb-0">{"))"}</p>
                                                </p>
                                                <p className="mb-0">{"}"}</p>
                                            </p>
                                            <p className="mb-0">{"</ol>"}</p>
                                        </p>
                                        <p>);</p>
                                    </p>
                                    <p>{"}"}</p>
                                </p>
                                <p className="code">
                                    <span style={{ color: "#b1b1b1" }}>{"// This is the parent"}</span>
                                    <p className="mb-0">const <span className="text-warning">Example</span>{" = () => {"}</p>
                                    <p className="mb-0 ps-3">
                                        <p className="mb-0">const [<span className="bg-danger text-white">allGoals</span>, <span className="fw-bold text-danger">updateAllGoals</span>] = useState([]); <span style={{ color: "#b1b1b1" }}>{"--> lifting state up"}</span></p>
                                        <p className="mb-0">const <span className="bg-warning text-dark">addGoal</span>{" = (goal) => {"}</p>
                                        <p className="mb-0 ps-3">
                                            <p className="mb-0">
                                                <span className="fw-bold text-danger">udpateAllGoals</span>([
                                                <p className="mb-0 ps-3">
                                                    ...<span className="bg-danger text-white">allGoals</span>,
                                                </p>
                                                <p className="mb-0 ps-3">
                                                    goal
                                                </p>
                                                ]);
                                            </p>
                                        </p>
                                        <p>...</p>
                                        <p className="mb-0">return (</p>
                                        <p className="ps-3 mb-0">
                                            <p className="mb-0">{"<"}<span className="fw-bold text-info">GoalForm</span> <i><b>onAdd</b></i>={"{"}<span className="bg-warning text-dark">addGoal</span>{"}"}{" />"} <span style={{ color: "#b1b1b1" }}>{"// get new state object from first child"}</span></p>
                                            <p className="mb-0">{"<"}<span className="fw-bold text-info">ListOfGoals</span> <i><b>goals</b></i>={"{"}<span className="bg-danger">allGoals</span>{"}"} {" />"} <span style={{ color: "#b1b1b1" }}>{"// sending modified state list to second child"}</span></p>
                                        </p>
                                    </p>
                                    <p>{")}"}</p>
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