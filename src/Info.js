import { Link } from "react-router-dom";

function Info() {
    return (
        <div className="p-5">
            <div className="justify-content-between navbar">
                <h2>About this lesson: <span className="text-primary">/clone_element</span> branch</h2>
                <p className="code"><span className="text-light">terminal></span> git checkout <span className="text-warning">clone_element</span></p>
            </div>
            <hr></hr>
            <div className="container mt-5">
                <h3 className="mb-5">This branch is created to understand <span className="text-bg-success fw-bold px-1 fst-italic">React.cloneElement()</span> method in React.js</h3>
                <ul className="d-grid gap-5">
                    <li>
                        <h3>What is React.cloneElement() method and why do we use it?</h3>
                        <p>
                            React.cloneElement() is a method that lets you clone a React element and modify its props or children without changing the original element.
                        </p>
                        <p>We use React.cloneElement() when we want to:</p>
                        <ul>
                            <li>Pass additional props to a child component</li>
                            <li>Modify existing props</li>
                            <li>Enhance or control children dynamically</li>
                        </ul>
                        <hr></hr>
                    </li>
                    <li>
                        <h3>How does cloneElement() actually work?</h3>
                        <p>
                            <span className="fw-bold mx-1">cloneElements()</span>
                            creates a copy of a React element and lets you add or override props and children without changing the original element.
                        </p>
                        <p>
                            <span className="fw-bold">To better understand</span> how it works, we will use an example of changing the gap between links in the footer.
                            This example shows how we can control the spacing between list items dynamically.
                        </p>
                        <hr></hr>
                        <h3>How can we implement this thing?</h3>
                        <ul className="d-grid gap-4 list-unstyled">
                            <li>
                                <h5>I have defined a new component called <span className="text-success fw-bold">{"<Example />"}</span> inside components folder</h5>
                                <p>This component uses a child component called <span className="text-success fw-bold">{"<Row />"}</span> to control the spacing between list items.</p>
                                <p>The <span className="text-success fw-bold">{"<Row />"}</span>component receives a spacing prop and applies it to its children. It uses React.Children.map()
                                    to loop through each child element and React.cloneElement() to add custom styles (padding) without modifying the original elements.</p>
                                <p>By changing the spacing prop, we can dynamically adjust the gap between the list items.</p>
                                <p className="code">
                                    <p className="mb-0"><span className="text-warning">{"<Row"}<span className="text-info px-2">spacing={"{'10px'}"}</span>>...{"</Row>"}</span></p>
                                    <p className="mb-0"><span className="text-warning">{"<Row"}<span className="text-info px-2">spacing={"{'20px'}"}</span>>...{"</Row>"}</span></p>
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