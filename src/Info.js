import { Link } from "react-router-dom";

function Info() {
    return (
        <div className="p-5">
            <div className="justify-content-between navbar">
                <h2>About this lesson: <span className="text-primary">/higher_order_component</span> branch</h2>
                <p className="code"><span className="text-light">terminal></span> git checkout <span className="text-warning">higher_order_component(HOC)</span></p>
            </div>
            <hr></hr>
            <div className="container mt-5">
                <h3 className="mb-5">This branch is created to understand <span className="text-bg-success fw-bold px-1 fst-italic">HOC</span> in React.js</h3>
                <ul className="d-grid gap-5">
                    <li>
                        <h3>What is HOC and why do we use it?</h3>
                        <p>HOC stands for Higher-Order Component, a pattern commonly used in React (a JavaScript library for building user interfaces).</p>
                        <p>A Higher-Order Component (HOC) is a function that:
                            <ol>
                                <li>Takes a component as input</li>
                                <li>Returns a new enhanced component</li>
                            </ol>
                        </p>
                        <p>We use HOC to:</p>
                        <ul>
                            <li><b>Code Reusability</b> Instead of repeating logic across multiple components (e.g., authentication, logging), you can reuse it via an HOC.</li>
                            <li><b>Separation of Concerns </b>
                                <span>Keeps your core component focused on UI, while the HOC handles behavior like:</span>
                                <ul>
                                    <li>Data fetching</li>
                                    <li>Authorization</li>
                                    <li>State management</li>
                                </ul>
                            </li>
                            <li><b>Cross-Cutting Concerns </b>
                                <span>Useful for applying the same logic across many components:</span>
                                <ul>
                                    <li>Tracking user activity</li>
                                    <li>Injecting props</li>
                                    <li>Handling permissions</li>
                                </ul>
                            </li>
                            <li><b>Cleaner Code</b> Avoids duplicating logic and keeps components simpler and more maintainable.</li>
                        </ul>
                        <hr></hr>
                    </li>
                    <li>
                        <h3 className="mb-3">How does HOC actually work?</h3>
                        <p>
                            Simply, it takes a component and add new features to it!</p>
                        <p>
                            <span className="fw-bold">To better understand</span> how it works, we're having an example on tracking mouse position on screen.
                        </p>
                        <hr></hr>
                        <h3>How can we implement this thing?</h3>
                        <ul className="d-grid gap-4 list-unstyled">
                            <li>
                                <h5>We have an <span className="text-success fw-bold">{"<Example />"}</span> inside components folder</h5>
                                <p>First, we need to define a component for logging mouse position <span className="text-success fw-bold">Panel Mouse Logger</span> inside Example component, let's call this component as <b>Wrapped Component</b></p>
                                <p>This component accepts mouse position props, and displays them on screen.</p>
                                <p className="code">
                                    <p className="mb-0">const <span className="text-warning">PanelMouseLogger</span>{" = ({"}<span className="bg-danger text-white">mousePosition</span>{"}) => {"}</p>
                                    <p className="mb-0 ps-3">
                                        <p className="mb-0">return (</p>
                                        <p className="ps-3 mb-0">
                                            <p className="mb-0">{"<div>"}</p>
                                            <p className="mb-0 ps-3">
                                                <p className="mb-0">{"<span>x: { "}<span className="bg-danger text-white">mousePosition</span>.x{" } </span>"}</p>
                                                <p className="mb-0">{"<span>y: { "}<span className="bg-danger text-white">mousePosition</span>.y{" } </span>"}</p>
                                            </p>
                                            <p className="mb-0">{"</div>"}</p>
                                        </p>
                                        <p>);</p>
                                    </p>
                                    <p>}</p>
                                </p>
                                <p>
                                    Now, we define the Higher Order Component <span className="text-success">withMousePosition</span> which will be called <b>Wrapper Component</b>
                                </p>
                                <p>This Component accepts <span className="text-success fw-bold">Panel Mouse Logger</span> as <b>Wrapped Component</b> and will add new features to track mouse movements.</p>
                                <p className="code">
                                    <p className="mb-0">export const <span className="text-success">witMousePosition</span>{" = ("}<span className="bg-primary text-dark">WrappedComponent</span>{") => {"}</p>
                                    <p className="mb-0 ps-3">
                                        <p className="mb-0">return (props) {"=> {"}</p>
                                        <p className="mb-0 ps-3">
                                            <p className="mb-0">const [<span className="text-dark bg-light">{"position"}</span>, <span className="bg-success">setPosition</span>] = useState({"{x: 0, y:0}"});</p>
                                            <p className="mb-0">return (</p>
                                            <p className="ps-3 mb-0">
                                                <p className="mb-0">useEffect(() => {"{"}</p>
                                                <p className="mb-0 ps-3">
                                                    <p className="mb-0">const <span className="text-info">handleMousePositionChange</span> = (e) {"=> {"}</p>
                                                    <p className="mb-0 ps-3">
                                                        <p className="mb-0"><span className="bg-success">setPosition</span>({"{"}</p>
                                                        <p className="mb-0 ps-3">
                                                            <p className="mb-0">x: e.clientX;</p>
                                                            <p className="mb-0">y: e.clientY;</p>
                                                        </p>
                                                        <p className="mb-0">{"});"}</p>
                                                    </p>
                                                    <p>{"};"}</p>
                                                </p>
                                                <p className="mb-0">window.addEventListener('mousemove', <span className="text-info">handleMousePositionChange</span>);</p>
                                                <p className="mb-0">return (</p>
                                                <p className="ps-3 mb-0">
                                                    <p className="mb-0">window.removeEventListener('mousemove', <span className="text-info">handleMousePositionChange</span>);</p>
                                                </p>
                                                <p className="mb-0">);</p>
                                                <p>{"}, []);"}</p>
                                            </p>
                                            <p>);</p>
                                            <p className="mb-0">{"return <"}<span className="bg-primary text-dark">WrappedComponent</span> {"{...props}"} <span className="bg-danger text-white">mousePosition</span>={"{"}<span className="text-dark bg-light">{"position"}</span>{"}"} {"/>"}</p>
                                        </p>
                                        <p>{"};"}</p>
                                    </p>

                                </p>
                                <p>Now all we need to do is to wrap the <span className="text-success fw-bold">PanelMousePosition</span> with <span className="text-success fw-bold">withMousePosition</span></p>
                                <p>Let's call the modified version of the component as <span className="text-success fw-bold">Panel Mouse Tracker</span></p>
                                <p className="code">
                                    <p>const <span className="bg-success">PanelMouseTracker</span> = <span className="text-success">withMousePosition</span>(<span className="text-warning">PanelMouseLogger</span>);</p>
                                    <p className="mb-0">const <span className="text-warning">Example</span>{" = () => {"}</p>
                                    <p className="mb-0 ps-3">
                                        <p className="mb-0">return (</p>
                                        <p className="mb-0 ps-3">
                                            <p className="mb-0"><span className="bg-success">{"<PanelMouseTracker />"}</span></p>
                                        </p>
                                    </p>
                                    <p>)}</p>
                                    <p className="mt-2 border-top pt-2">Visit this page to see the result: <Link className='btn btn-success' to="/example">Example</Link></p>
                                </p>
                            </li>
                        </ul>
                    </li>
                </ul>
                <p className="alert alert-info">
                    <span>Higher Order Component always start with the word <b>with</b> -- ex: <span className="fst-italic px-1 py-0 code">withMousePosition</span></span>
                </p>
                <p>And that’s all!</p>
            </div>
        </div>
    );
}
export default Info;