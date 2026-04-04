import Navbar from "./components/Navbar";
import ToggleButton from "./components/ToggleButton";

function Info() {
    return (
        <div className="p-5">
            <div className="justify-content-between navbar">
                <h2>About this lesson: <span className="text-primary">/use_effect</span> branch</h2>
                <p className="code"><span className="text-light">terminal></span> git checkout <span className="text-warning">use_effect</span></p>
            </div>
            <hr></hr>
            <div className="container mt-5">
                <h3 className="mb-5">This branch is created to understand <span className="text-bg-success fw-bold px-1 fst-italic">useEffect()</span> hook in React.js</h3>
                <ul className="d-grid gap-5">
                    <li>
                        <h3>What is useEffect() hook?</h3>
                        <p>
                            useEffect() is a React Hook that lets you perform side effects in functional components.
                        </p>
                        <p>Side effects include things like:</p>
                        <ul>
                            <li>Fetching data from an API</li>
                            <li>Updating the DOM manually</li>
                            <li>Setting up subscriptions or timers</li>
                        </ul>
                        <hr></hr>
                    </li>
                    <li>
                        <h3>How does useEffect() actually work?</h3>
                        <p>The idea in one line
                            <span className="fw-bold mx-1">It tells React: 👉 “After rendering, run this code.”</span>
                        </p>
                        <p>
                            <span className="fw-bold">To better understand</span> how it works, we will use an example of changing the name of the browser tab
                            using the useEffect hook in React. When you click the button below, keep an eye on the tab title—it
                            will change.
                        </p>
                        <ToggleButton />
                        <hr></hr>
                        <h3>How can we implement this thing?</h3>
                        <ul className="d-grid gap-4 list-unstyled">
                            <li>
                                <h5>I have defined a new component called <span className="text-success fw-bold">{"<ToggleButton />"}</span> inside components folder</h5>
                                <p>This component uses the useEffect hook to update the browser tab title whenever the state changes.</p>
                                <p>First, we create a state called <b>toggle</b> using useState, which starts as false.
                                    When the button is clicked, the changeToggle function runs and switches the value of toggle between true and false.</p>
                                <p className="code">
                                    <p className="mb-0">const [<span className="text-warning">toggle, setToggle</span>] = useState(<span className="text-danger">false</span>);</p>
                                    <p className="mb-0">const <span className="text-info">changeToggle</span> = () => {"{"}</p>
                                    <p className="mb-0 ps-3"><span className="text-warning">setToggle(<span className="text-light">!toggle</span>);</span></p>
                                    <p>};</p>
                                </p>
                            </li>
                            <li>
                                <h5>useEffect() hook</h5>
                                <p>useEffect listens for changes in the toggle state.</p>
                                <p>
                                    Every time toggle changes, the effect runs.
                                    Inside the effect, we update document.title:
                                    <ul>
                                        <li>If toggle is true → the tab title becomes "React App - Changed!"</li>
                                        <li>If toggle is false → it goes back to "React App"</li>
                                    </ul>
                                </p>
                                <p className="code">
                                    <p className="mb-0"><span className="text-warning">useEffect</span>(() => {"{"}</p>
                                    <p className="mb-0">document.title =  <span className="text-info">toggle</span>  ? "React App - Changed!" : "React App";</p>
                                    <p>}, [<span className="text-info">toggle</span>]);</p>
                                </p>
                                <p className="alert alert-info">
                                    Important Note:

                                    <ul className="my-1 bg-white py-2">
                                        <li>
                                            The square brackets <span className="fw-bold text-success">{"[]"}</span> at the end of the hook is known as dependency array in useEffect
                                        </li>
                                        <li>
                                            By adding <span className="fw-bold text-success">{"[toggle]"}</span>, the effect will run only when toggle changes.
                                            This ensures the browser tab title updates exactly when needed—no more, no less.
                                        </li>
                                    </ul>
                                </p>
                            </li>
                            <li>
                                <h5>Now, all we have to do is to call changeToggle() function inside onClick() event in a button tag as follows:</h5>
                                <p className="code">
                                    <p className="mb-0">{"<button onClick={"}<span className="text-warning">changeToggle</span>}>change title of this tab{"</button>"}</p>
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