import Navbar from "./components/Navbar";

function Info() {
    return (
        <div className="p-5">
            <div className="justify-content-between navbar">
                <h2>About this lesson: <span className="text-primary">/routing</span> branch</h2>
                <p className="code"><span className="text-light">terminal></span> git checkout <span className="text-warning">routing</span></p>
            </div>
            <hr></hr>
            <div className="container mt-5">
                <h3 className="mb-5">This branch is created to understand <span className="text-bg-success fw-bold px-1 fst-italic">routing</span> in React.js</h3>
                <ul className="d-grid gap-5">
                    <li>
                        <h3>How does routing actually work?</h3>
                        <p>In this branch, we have three basic routes:
                            <a className="link-danger mx-1 fw-semibold text-decoration-none" href="/about-us">/about-us</a>
                            <a className="link-danger mx-1 fw-semibold text-decoration-none" href="/home">/home</a>
                            <a className="link-danger mx-1 fw-semibold text-decoration-none" href="/info">/info</a>.
                            Each route is responsible for directing the user to a specific page. For example, if we want to visit the
                            home page, all we have to do is click the Home link in the navigation bar.
                        </p>
                        <Navbar cls={"border bg-danger text-light"} />
                        <hr></hr>
                    </li>
                    <li>
                        <h3>How do we create a route?</h3>
                        <p>Let’s consider this scenario: inside a React app, we have a Home page.
                            We could add an anchor <span className="text-success fw-bold">{"<a>"}</span> tag to the navigation bar, but in React
                            there is a better way to navigate between pages without re-rendering the entire website.
                        </p>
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