import { Link } from "react-router-dom";

function Info() {
    return (
        <div className="p-5">
            <div className="justify-content-between navbar">
                <h2>About this lesson: <span className="text-primary">/use_state</span> branch</h2>
                <p className="code"><span className="text-light">terminal></span> git checkout <span className="text-warning">use_state</span></p>
            </div>
            <hr></hr>
            <div className="container mt-5">
                <h3 className="mb-5">This branch is created to understand <span className="text-bg-success fw-bold px-1 fst-italic">useState()</span> hook in React.js</h3>
                <ul className="d-grid gap-5">
                    <li>
                        <h3>What is useState() hook and why do we use it?</h3>
                        <p>useState() is one of the most fundamental hooks in React. It allows you to add state to functional components, which wasn’t possible before hooks were introduced. Let’s break it down carefully.</p>
                        <p>useState() is a function provided by React:
                            <ol>
                                <li>It lets you store and manage data that can change over time in a component.</li>
                                <li>When the state changes, the component re-renders automatically to reflect the new data.</li>
                            </ol>
                        </p>
                        <p>We use useState hook for:
                            <ul>
                                <li><b>Dynamic UI:</b>  Components can display changing data (like counters, form inputs, toggles).</li>
                                <li><b>Reactivity:</b> When state changes via setCount, React automatically re-renders the component.</li>
                                <li><b>Cleaner code:</b> Avoids the need for class components just to use this.state.</li>
                                <li><b>Multiple states:</b> You can call useState() multiple times for different pieces of state.</li>
                            </ul>
                        </p>
                        <hr></hr>
                    </li>
                    <li>
                        <h3 className="mb-3">How does useState() hook actually work?</h3>
                        <p>
                            Simply, it defines a state and handle its changes over time in a component.</p>
                        <p>
                            <span className="fw-bold">To better understand</span> how it works, we're having an example on manage counter value using two buttons (increase & decrease).
                        </p>
                        <hr></hr>
                        <h3>How can we implement this thing?</h3>
                        <ul className="d-grid gap-4 list-unstyled">
                            <li>
                                <h5>We have an <span className="text-success fw-bold">{"<Example />"}</span> inside components folder</h5>
                                <p>First, we need to define a state to handle the change over time, the <span className="text-success fw-bold">counter</span> state will be initialised with "0".</p>
                                <p>This state is being handled with useState() hook as follows:</p>
                                <p className="code">
                                    <p className="mb-0">const <span className="text-warning">Example</span> {"= () => {"}</p>
                                    <p className="mb-0 ps-3">
                                        <p className="mb-0">const [<span className="text-white bg-success">counter</span>, <span className="text-white bg-primary">setCounter</span>] = <span className="text-info">useState</span>(0);</p>
                                        <p>...</p>
                                    </p>
                                    <p>}</p>
                                </p>
                                <p>
                                    Now, we define two functions to handle the changes <span className="fw-bold text-success">increaseCounter</span> and <span className="fw-bold text-success">decreaseCounter</span>
                                </p>
                                <p>Those functions use <span className="text-success fw-bold">setCounter</span> function to handle the <b>counter</b> state.</p>
                                <p className="code">
                                    <p className="mb-0">const <span className="text-warning">Example</span> {"= () => {"}</p>
                                    <p className="mb-0 ps-3">
                                        <p className="mb-0">const [<span className="text-white bg-success">counter</span>, <span className="text-white bg-primary">setCounter</span>] = <span className="text-info">useState</span>(0);</p>
                                        <p>...</p>
                                    </p>
                                    <p className="mb-0 ps-3">
                                        <p className="mb-0">const <span className="text-info">increaseCounter</span> {"= ("}<span className="text-white bg-success">counter</span>{") => {"}</p>
                                        <p className="mb-0 ps-3">
                                            <p className="mb-0"><span className="text-white bg-primary">setCounter</span>((<span className="text-white bg-success">counter</span>) => <span className="text-white bg-success">counter</span> + 1);</p>
                                        </p>
                                        <p>{"};"}</p>
                                        <p className="mb-0">const <span className="text-info">decreaseCounter</span> {"= ("}<span className="text-white bg-success">counter</span>{") => {"}</p>
                                        <p className="mb-0 ps-3">
                                            <p className="mb-0"><span className="text-white bg-primary">setCounter</span>((<span className="text-white bg-success">counter</span>) => <span className="text-white bg-success">counter</span> - 1);</p>
                                        </p>
                                        <p>{"};"}</p>
                                        <p>...</p>
                                    </p>
                                    <p>{"};"}</p>
                                </p>
                                <p>Now all we have to do is to call these functions inside buttons as parameters for <span className="text-success fw-bold">onClick</span> event</p>
                                <p className="code">
                                    <p>const <span className="text-warning">Example</span> {"= () => {"}</p>
                                    <p className="ps-3">
                                        <p className="mb-0">const [<span className="text-white bg-success">counter</span>, <span className="text-white bg-primary">setCounter</span>] = <span className="text-info">useState</span>(0);</p>
                                    </p>
                                    <p className="mb-0 ps-3">
                                        <p className="mb-0">const <span className="text-info">increaseCounter</span> {"= ("}<span className="text-white bg-success">counter</span>{") => {"}</p>
                                        <p className="mb-0 ps-3">
                                            <p className="mb-0"><span className="text-white bg-primary">setCounter</span>((<span className="text-white bg-success">counter</span>) => <span className="text-white bg-success">counter</span> + 1);</p>
                                        </p>
                                        <p>{"};"}</p>
                                        <p className="mb-0">const <span className="text-info">decreaseCounter</span> {"= ("}<span className="text-white bg-success">counter</span>{") => {"}</p>
                                        <p className="ps-3">
                                            <p className="mb-0"><span className="text-white bg-primary">setCounter</span>((<span className="text-white bg-success">counter</span>) => <span className="text-white bg-success">counter</span> - 1);</p>
                                        </p>
                                        <p>{"};"}</p>
                                        <p className="mb-0">return (</p>
                                        <p className="mb-0 ps-3">
                                            <p className="mb-0">{"<p>"} Counter: {"{"}<span className="bg-success">counter</span>{"} </p>"}</p>
                                            <p className="mb-0">{"<button"} onClick={"{"}<span className="text-info">increaseCounter</span>{"} >Increase</button>"}</p>
                                            <p className="mb-0">{"<button"} onClick={"{"}<span className="text-info">decreaseCounter</span>{"} >Decrease</button>"}</p>
                                            <p className="mb-0"></p>
                                        </p>
                                        <p>);</p>
                                    </p>
                                    <p>{"};"}</p>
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