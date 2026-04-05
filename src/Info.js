import { Link } from "react-router-dom";

function Info() {
    return (
        <div className="p-5">
            <div className="justify-content-between navbar">
                <h2>About this lesson: <span className="text-primary">/containment</span> branch</h2>
                <p className="code"><span className="text-light">terminal></span> git checkout <span className="text-warning">containment</span></p>
            </div>
            <hr></hr>
            <div className="container mt-5">
                <h3 className="mb-5">This branch is created to understand <span className="text-bg-success fw-bold px-1 fst-italic">Containment</span> in React.js</h3>
                <ul className="d-grid gap-5">
                    <li>
                        <h3>What is Containment and why do we use it?</h3>
                        <p>
                            Containment is a better way to reduce code duplication, like using inhertence in Programming.
                            Containment means creating reusable components that hold common code. You can then change how each
                            component behaves by passing different props, instead of repeating the same code again and again.
                        </p>
                        <hr></hr>
                    </li>
                    <li>
                        <h3>How does Containment actually work?</h3>
                        <p>
                            <span className="fw-bold mx-1">Containment</span>
                            creates a React element holds the common code and lets you add or override props and children without changing the original element.
                        </p>
                        <p>
                            <span className="fw-bold">To better understand</span> how it works, We will use an example of creating reusable button
                            components inside a modal. This example shows how we can reuse the same Button component and customize it by passing different props, such as the background style.
                        </p>
                        <hr></hr>
                        <h3>How can we implement this thing?</h3>
                        <ul className="d-grid gap-4 list-unstyled">
                            <li>
                                <h5>I have defined a new component called <span className="text-success fw-bold">{"<Example />"}</span> inside components folder</h5>
                                <p>This component uses a child component called <span className="text-warning fw-bold">{"<Modal />"}</span>, which contains reusable button components.</p>
                                <p className="code">
                                    <p className="mb-0">const <span className="text-warning">Modal</span>{" = () => {"}</p>
                                    <p className="mb-0 ps-3">
                                        ...
                                        <p className="mb-0 text-info">{"<CancelButton"} /></p>
                                        <p className="mb-0 text-info">{"<DeleteButton"} /></p>
                                    </p>
                                    <p>}</p>
                                </p>
                                <p>
                                    The <span className="text-success fw-bold">{"<Button />"}</span>component accepts props such as background and children to control its appearance and content.
                                    The <span className="text-secondary fw-bold">{"<CancelButton />"}</span> and <span className="text-danger fw-bold">{"<CancelButton />"}</span> components reuse <span className="text-success fw-bold">{"<Button />"}</span> and customize it by passing different props.
                                </p>
                                <p className="code">
                                    <p className="mb-0">const <span className="text-warning">Button</span>{" = ("} <span>{"{children, background}"}</span>{") => {"}</p>
                                    <p className="mb-0 ps-3">
                                        {"<button "}
                                        <p className="mb-0 ps-3">className={"`btn btn-"}<span className="text-info">{"${background}"}</span>`></p>
                                        <p className="mb-0 ps-3">{"{children}"}</p>
                                        <p className="mb-0">{"</button>"}</p>
                                    </p>
                                    <p>}</p>
                                </p>
                                <p>By changing the props, we can dynamically control how each button looks and behaves without duplicating code.</p>
                                <p className="code">
                                    <p className="mb-0">const <span className="text-warning">CancelButton</span>{" = () => {"}</p>
                                    <p className="mb-0 ps-3">
                                        <span className="text-info">{"<Button "}</span>
                                        <p className="mb-0 ps-3"><span className="text-success">background=</span>{"'light'"}></p>
                                        <p className="mb-0 ps-3">...</p>
                                        <p className="mb-0"><span className="text-info">{"</Button>"}</span></p>
                                    </p>
                                    <p>}</p>
                                    <p className="mb-0 border-top pt-1">const <span className="text-warning">DeleteButton</span>{" = () => {"}</p>
                                    <p className="mb-0 ps-3">
                                        <span className="text-info">{"<Button "}</span>
                                        <p className="mb-0 ps-3"><span className="text-success">background=</span>{"'danger'"}></p>
                                        <p className="mb-0 ps-3">...</p>
                                        <p className="mb-0"><span className="text-info">{"</Button>"}</span></p>
                                    </p>
                                    <p>}</p>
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