import { Link } from "react-router-dom";
import CodeBlock from "./components/CodeBlock";

function Info() {
    return (
        <div className="p-5">
            <div className="justify-content-between navbar">
                <h2>About this lesson: <span className="text-primary">/use_ref</span> branch</h2>
                <CodeBlock code="git checkout use_ref" braces="cmd" /></div>
            <hr></hr>
            <div className="container mt-5">
                <h3 className="mb-5">This branch is created to understand <span className="text-bg-success fw-bold px-1 fst-italic">useRef()</span> in React.js</h3>
                <ul className="d-grid gap-5">
                    <li>
                        <h3>What is useRef() hook and why do we use it?</h3>
                        <p>
                            useRef() is a hook in React that lets you create a mutable reference object that persists across renders without causing re-renders when it changes.
                        </p>
                        <p>We use useRef() hook for:</p>
                        <ul>
                            <li>Accessing DOM elements directly
                                <p className="mb-0 mt-1">Useful for:</p>
                                <ul>
                                    <li>Focusing inputs</li>
                                    <li>Scrolling</li>
                                    <li>Measuring elements</li>
                                </ul>
                            </li>
                            <li>Storing mutable values without re-rendering (Unlike state (useState), updating a ref does NOT re-render the component.)
                                <p className="mb-0 mt-1">Useful for:</p>
                                <ul>
                                    <li>Counters not shown in UI</li>
                                    <li>Storing previous values</li>
                                    <li>Performance-sensitive data</li>
                                </ul>
                            </li>
                        </ul>
                        <hr></hr>
                    </li>
                    <li>
                        <h3>How does useRef() actually work?</h3>
                        <p>
                            <span className="fw-bold mx-1">useRef()</span>
                            Creates a persistent object that holds a mutable value and lets you access or update it across renders without causing the component to re-render.
                        </p>
                        <p>
                            <span className="fw-bold">To better understand</span> how it works, we will look at two separate examples.
                        </p>
                        <ol>
                            <li>
                                Focusing an input field – This example demonstrates how <span className="bg-secondary text-white px-1">useRef()</span>
                                can be used to directly access a DOM element. Clicking a button sets focus on the input field without re-rendering the component.
                            </li>
                            <li>
                                Simple calculator – In this example, <span className="bg-secondary text-white px-1">useRef()</span> is used to store and manipulate values for calculator operations (+, -, *, /)
                                as well as resetting the input and the result. This shows how <span className="bg-secondary text-white px-1">useRef()</span> can persist mutable values across renders without triggering updates to the UI.
                            </li>
                        </ol>
                        <hr></hr>
                        <h3>How can we implement this thing?</h3>
                        <ul className="d-grid gap-4 list-unstyled">
                            <li>
                                <h5>First <span className="text-success fw-bold">{"<Example />"}</span> inside components folder</h5>
                                <p>This component uses useRef() hook to focus on <span className="text-danger fw-bold">{"<input />"}</span> field.</p>
                                <p className="code">
                                    <p className="mb-0">const <span className="text-warning">Example</span>{" = () => {"}</p>
                                    <p className="mb-0 ps-3">
                                        const <span className="bg-danger">inputRef</span> = <span className="text-info">useRef</span>(null);
                                        <p>...</p>
                                        <p className="mb-0">return (</p>
                                        <p className="mb-0 ps-3">{"<input "} ref="<span className="bg-danger">inputRef</span>"{" ... />"}</p>
                                    </p>
                                    <p>{")}"}</p>
                                </p>
                                <p>
                                    Now, we define a <span className="text-success fw-bold">{"<button>"}</span> and a function <span className="fw-bold">focusInput()</span> to be added as an event to this button, this function triggers input refrence.
                                </p>
                                <p className="code">
                                    <p className="mb-0">const <span className="text-warning">Example</span>{" = () => {"}</p>
                                    <p className="mb-0 ps-3">
                                        const inputRef = useRef(null);
                                        <p className="mb-0">const <span className="bg-danger">focusInput</span>{" = () => {"}</p>
                                        <p className="mb-0 ps-3">inputRef.current.focus();</p>
                                        <p className="mb-0">{"}"}</p>
                                        <p className="mb-0">return (</p>
                                        <p className="mb-0 ps-3">{"<input "} ref="inputRef" {"... />"}</p>
                                        <p className="mb-0 ps-3">{"<button "} onClick="<span className="bg-danger">focusInput</span>" {"... >"}</p>
                                    </p>
                                    <p>{")}"}</p>
                                    <p className="mt-2 border-top pt-2">Visit this page to see the result: <Link className='btn btn-success' to="/example">Example</Link></p>
                                </p>
                                <p className="alert alert-info">
                                    Note:
                                    <p><span className="bg-primary text-white px-1 fw-bold">.current</span> and <span className="bg-primary text-white px-1 fw-bold">focus()</span> are built-in methods, no need to define them!</p>
                                </p>
                            </li>
                            <li>
                                <hr></hr>
                                <h5>Second <span className="text-success fw-bold">{"<Example2 />"}</span> inside components folder</h5>
                                <p>This component uses useRef() hook to proceed basic mathematical operations inside simple calculator</p>
                                <p className="alert alert-warning">Note that we need to define a state to hold the result inside it, so we need <span className="fw-bold bg-warning px-1 text-white">useState()</span> hook</p>
                                <p className="code">
                                    <p className="mb-0">const <span className="text-warning">Example2</span>{" = () => {"}</p>
                                    <p className="mb-0 ps-3">
                                        <p className="mb-0">const <span className="bg-danger">inputRef</span> = <span className="text-info">useRef</span>(null);</p>
                                        <p className="mb-0">const [<span className="bg-info text-dark">result</span>, setResult] = <span className="text-info">useState</span>(0);</p>
                                        <p>...</p>
                                        <p className="mb-0">return (</p>
                                        <p className="mb-0 ps-3">{"<span>"} <span className="bg-info text-dark">{"{result}"}</span> {"</span>"}</p>
                                        <p className="mb-0 ps-3">{"<input "} ref="<span className="bg-danger">inputRef</span>" {"... />"}</p>
                                    </p>
                                    <p>{")}"}</p>
                                </p>
                                <p>
                                    Now, we define a <span className="text-success fw-bold">{"<button>"}</span> and a function <span className="fw-bold">add()</span> to be added
                                    as an event to this button, this function represents (plus) method in calculator.
                                </p>
                                <p className="code">
                                    <p className="mb-0">const <span className="text-warning">Example</span>{" = () => {"}</p>
                                    <p className="mb-0 ps-3">
                                        <p className="mb-0">const <span className="text-danger fw-bold">inputRef</span> = useRef(null);</p>
                                        <p className="mb-0">const [<span className="text-info">result</span>, <span className="bg-info text-dark">setResult</span>] = useState(0);</p>
                                        <p></p>
                                        <p className="mb-0">const <span className="bg-danger">add</span>{" = (e) => {"}</p>
                                        <p className="mb-0 ps-3"><span className="bg-info text-dark">setResult</span>((<span className="text-info">result</span>{") => "}<span className="text-info">result</span> + Number(<span className="text-danger fw-bold">inputRef</span>.current.value))</p>
                                        <p className="mb-0">{"}"}</p>
                                        <p>...</p>
                                        <p className="mb-0">return (</p>
                                        <p className="mb-0 ps-3">{"<input "} ref="inputRef" {"... />"}</p>
                                        <p className="mb-0 ps-3">{"<button "} onClick="<span className="bg-danger">add</span>"{"}>+</button>"}</p>
                                    </p>
                                    <p>{")}"}</p>
                                    <p className="mt-2 border-top pt-2">Visit this page to see the result: <Link className='btn btn-success' to="/example-2">Example2</Link></p>
                                </p>
                                <p className="alert alert-info">
                                    Note:
                                    <p>1. <span className="bg-primary text-white px-1 fw-bold">Number()</span> is also a built-in method</p>
                                    <p>2. Operation methods (-, *, /) work the same, just duplicate the add() method then change the operation to the desired one</p>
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