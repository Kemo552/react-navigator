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
                        <ul className="d-grid gap-4 list-unstyled">
                            <li>
                                <h5>1. Add a <span className="text-success">{"<Routes>"}</span> container and define your routes inside App.js</h5>
                                <p className="code">
                                    <p className="text-warning mb-0">{"<Routes>"}</p>
                                    <span className="text-warning me-3 ps-4">{"<Route"}</span>
                                    <span className="text-info me-3">path='/home'</span>
                                    <span className="text-success fw-bold">element={"{ <Home /> }"}</span>
                                    >Home
                                    <span className="text-warning">{"</Route>"}</span>
                                    <p className="text-warning mb-0">{"</Routes>"}</p>
                                </p>
                                <ol className="border bg-white py-2">
                                    <p className="fw-bold">Important Notes:</p>
                                    <li>
                                        All routes should be wrapped inside <span className="fw-bold text-success">{"<Routes>"}</span> tag.
                                    </li>
                                    <li>
                                        The path refers to the route URI, and element refers to the component being rendered (here, we render the <span className="fw-bold text-success">{"<Home />"}</span> component)
                                    </li>
                                </ol>
                            </li>
                            <li>
                                <h5>2. Replace <span className="text-success">{"<a>"}</span> tag with <span className="text-success">{"<Link>"}</span></h5>
                                <h6>before:</h6>
                                <p className="code"><span className="text-warning me-3">{"<a"}</span><span className="text-info">href='/home'</span>> Home <span className="text-warning">{"</a>"}</span></p>
                                <h6>after:</h6>
                                <p className="code"><span className="text-warning me-3">{"<Link"}</span><span className="text-info">to='/home'</span>> Home <span className="text-warning">{"</Link>"}</span></p>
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