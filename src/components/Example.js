import React from "react";

const Row = ({ children, spacing }) => {
    const childStyle = {
        paddingTop: `${spacing}`,
        paddingBottom: `${spacing}`,
    };

    return (
        <div className="col-4 p-5 bg-dark text-light">
            <h5>Section</h5>
            <p className="alert alert-warning">Gap between elements: {spacing}</p>
            <ul className="nav flex-column">
                {
                    React.Children.map(children, (child, index) => {
                        return React.cloneElement(child, {
                            style: {
                                ...child.props.style,
                                ...childStyle
                            }
                        })
                    })
                }
            </ul>
        </div>
    );
};

export default function Example() {

    return (
        <div className="container py-5">
            <h3>This example related to Footer</h3>
            <p>
                Instead of duplicate the code, all we have to do is to call
                <span className="text-success fw-bold px-1">{"<Row />"}</span>
                element and control the spacing as we need.
            </p>
            <div className="d-flex">
                <Row spacing={"10px"}>
                    <li className="nav-item mb-2">
                        <a href="/" className="nav-link p-0 text-body-light">Home</a>
                    </li>
                    <li className="nav-item mb-2">
                        <a href="/" className="nav-link p-0 text-body-light">Features</a>
                    </li>
                    <li className="nav-item mb-2">
                        <a href="/" className="nav-link p-0 text-body-light">Pricing</a>
                    </li>
                    <li className="nav-item mb-2">
                        <a href="/" className="nav-link p-0 text-body-light">FAQs</a>
                    </li>
                    <li className="nav-item mb-2">
                        <a href="/" className="nav-link p-0 text-body-light">About</a>
                    </li>
                </Row>
                <Row spacing={"20px"}>
                    <li className="nav-item mb-2">
                        <a href="/" className="nav-link p-0 text-body-light">Home</a>
                    </li>
                    <li className="nav-item mb-2">
                        <a href="/" className="nav-link p-0 text-body-light">Features</a>
                    </li>
                    <li className="nav-item mb-2">
                        <a href="/" className="nav-link p-0 text-body-light">Pricing</a>
                    </li>
                    <li className="nav-item mb-2">
                        <a href="/" className="nav-link p-0 text-body-light">FAQs</a>
                    </li>
                    <li className="nav-item mb-2">
                        <a href="/" className="nav-link p-0 text-body-light">About</a>
                    </li>
                </Row>
            </div>
        </div >
    );
}