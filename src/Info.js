import { Link } from "react-router-dom";

function Info() {
    return (
        <div className="p-5">
            <div className="justify-content-between navbar">
                <h2>About this lesson: <span className="text-primary">/props_order</span> branch</h2>
                <p className="code"><span className="text-light">terminal></span> git checkout <span className="text-warning">props_order</span></p>
            </div>
            <hr></hr>
            <div className="container mt-5">
                <h3 className="mb-5">This branch is created to understand <span className="text-bg-success fw-bold px-1 fst-italic">Props Ordering</span> in React.js</h3>
                <ul className="d-grid gap-5">
                    <li>
                        <h3>Why it is so important to order the props in React?</h3>
                        <p>
                            <ol>
                                <li>
                                    <b>Explicit vs. Spread Props</b>
                                    <p>
                                        When you write something like:
                                    </p>
                                    <p className="code">{"<Button "} <span className="text-warning">type='primary'</span> <span className="text-info">{"{...props}"}</span> {"/>"}</p>
                                    <p>
                                        <ul>
                                            <li>type="primary" is defined first.</li>
                                            <li>If props contains type="secondary", it overwrites "primary".</li>
                                        </ul>
                                    </p>
                                    <p>
                                        If you swap the order:
                                    </p>
                                    <p className="code">{"<Button "} <span className="text-info">{"{...props}"}</span> <span className="text-warning">type='primary'</span> {"/>"}</p>
                                    <p>
                                        <ul>
                                            <li>Now "primary" will always win, even if props has a type.</li>
                                        </ul>
                                    </p>
                                    <p className="alert alert-info"><b>Takeaway:</b> The last value for a prop wins in JSX.</p>
                                </li>
                                <li>
                                    <b>Avoiding accidental overrides</b>
                                    <p>
                                        Imagine a reusable component:
                                    </p>
                                    <p className="code">
                                        <p className="mb-0">{"const Button = ({ type, ...props }) => ("}</p>
                                        <p className="mb-0 ps-3">
                                            <p className="mb-0">{"<button className={`Button ${type}`} {...props}></button>"}</p>
                                        </p>
                                        <p className="mb-0">);</p>
                                    </p>
                                    <p>If a parent passes:</p>
                                    <p className="code">{"<Button type='secondary' onClick={handleClick} />"}</p>
                                    <p>
                                        <ul>
                                            <li>If ...props is before type, the parent’s type could overwrite your default styling.</li>
                                            <li>This could break the UI if you rely on a specific type for styles.</li>
                                        </ul>
                                    </p>
                                </li>
                                <li>
                                    <b>Event Handlers and Function Props</b>
                                    <p>
                                        Order is critical for event handlers:
                                    </p>
                                    <p className="code">{"<button onClick={() => console.log('Default')} {...props}>Click</button>"}</p>
                                    <p>If a parent passes:</p>
                                    <p className="code">{"<Button type='secondary' onClick={handleClick} />"}</p>
                                    <p>
                                        <ul>
                                            <li>If props contains its own onClick, it overrides the default handler.</li>
                                            <li>If you want a default handler to run even when a parent passes onClick, it must come after the spread, or you need to merge them manually.</li>
                                        </ul>
                                    </p>
                                </li>
                            </ol>
                        </p>
                        <hr></hr>
                    </li>
                    <li>
                        <h3 className="mb-3">How does Ordering the props actually affect the result?</h3>
                        <p>
                            Simply, it plays an essential role on how states and events could be used.</p>
                        <p>
                            <span className="fw-bold">To better understand</span> how it affects, we're having an example on passing onClick events before and after spread operator.
                        </p>
                        <hr></hr>
                        <h3>How can we implement this thing?</h3>
                        <ul className="d-grid gap-4 list-unstyled">
                            <li>
                                <h5>We have an <span className="text-success fw-bold">{"<Example />"}</span> inside components folder</h5>
                                <p>First, we need to define two identical components, <span className="text-success fw-bold">Button1</span> and <span className="text-success fw-bold">Button2</span>.</p>
                                <p><span className="text-success fw-bold">Button1</span> sets <b>onClick()</b> event <span className="text-danger fw-bold fst-italic">before</span> <b>spread operator <span className="px-1 bg-success fst-italic text-white">...props</span></b> as follows:</p>
                                <p className="code">
                                    <p className="mb-0">const <span className="text-warning">Button1</span> {"= ({"}<span className="bg-success">...props</span>{"}) => {"}</p>
                                    <p className="mb-0 ps-3">
                                        <p className="mb-0">return {"<button "}<span className="text-white bg-primary">onClick</span>{"={() => alert('parent is triggered!')}"} <span className="bg-success">{"{...props}"}</span> {">Login</button"}</p>
                                    </p>
                                    <p>}</p>
                                </p>
                                <p>
                                    Whereas <span className="text-success fw-bold">Button2</span> sets <b>onClick()</b> event <span className="text-danger fw-bold fst-italic">after</span> <b>spread operator <span className="px-1 bg-success fst-italic text-white">...props</span></b> as follows:
                                </p>
                                <p className="code">
                                    <p className="mb-0">const <span className="text-warning">Button2</span> {"= ({"}<span className="bg-success">...props</span>{"}) => {"}</p>
                                    <p className="mb-0 ps-3">
                                        <p className="mb-0">return {"<button "}<span className="bg-success">{"{...props}"}</span> <span className="text-white bg-primary">onClick</span>{"={() => alert('parent is triggered!')}"} {">Login</button"}</p>
                                    </p>
                                    <p>}</p>
                                </p>
                                <p>Now let's call those components inside <span className="text-success fw-bold">Example</span> component</p>
                                <p className="code">
                                    <p className="mb-0">const <span className="text-warning">Example</span> {"= () => {"}</p>
                                    <p className="mb-0 ps-3">
                                        <p className="mb-0">return(</p>
                                        <p className="ps-3 mb-0">
                                            <p className="mb-0">{"<div>"}</p>
                                            <p className="ps-3 mb-0">
                                                <p className="mb-0">{"<"}<span className="text-warning">Button1</span> <span className="bg-primary">onClick</span>{"={() => alert('Child is triggered!')}"} {"/>"} <span style={{ color: "#b1b1b1" }}>// child is triggered here!</span></p>
                                                <p className="mb-0">{"<"}<span className="text-warning">Button2</span> <span className="bg-primary">onClick</span>{"={() => alert('Child is triggered!')}"} {"/>"} <span style={{ color: "#b1b1b1" }}>// parent is triggered here!</span></p>
                                            </p>
                                            <p className="mb-0">{"</div>"}</p>
                                        </p>
                                        <p className="mb-0">);</p>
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
        </div >
    );
}
export default Info;