import { useState } from "react";

const Button1 = ({ ...props }) => {
    return (
        <button
            className="btn btn-success"
            onClick={() => { alert("Parent event is triggered!") }}
            {...props} // spread operator is (after) onClick event, changes from child will be accepted!
        >
            Login
        </button>
    );
}

const Button2 = ({ ...props }) => {
    return (
        <button
            className="btn btn-danger"
            {...props} // spread operator is (before) onClick event, changes from child will be ignored or overriden!
            onClick={() => { alert("Parent event is triggered!") }}
        >
            Login
        </button>
    );
}

export default function Example() {

    return (
        <div className="container py-5">
            <h3 className="pb-3">This example shows how order of props is important in React.js</h3>
            <p>We give attention on the order of <span className="fw-bold">click event <span className="fst-italic bg-success text-white px-1">onClick</span></span> and <span className="fw-bold">spread operator <span className="fst-italic bg-success text-white px-1">...props</span></span></p>
            <div className="row">
                <div className="col-6">
                    <div className="card d-flex mx-auto shadow">
                        <div className="card-header text-center">
                            <h4>Case 1</h4>
                        </div>
                        <div className="card-body mx-3">
                            <p className="fs-5">Spread operator <span className="text-danger">after</span> onClick event</p>
                            <p className="code">
                                <p className="mb-0" style={{ color: "#8bb885" }}>// this is the parent</p>
                                <p className="mb-0">{"<button"}</p>
                                <p className="mb-0 ps-3">
                                    <p className="mb-0 text-info">onClick={"{"}() => alert(){"}"}</p>
                                    <p className="mb-0 text-warning">{"{"}...props{"}"}</p>
                                </p>
                                <p>{">"}...{"</button>"}</p>
                                <p className="mb-0 border-top pt-3 border-light" style={{ color: "#8bb885" }}>// this is the child</p>
                                <p className="mb-0">{"<Button"}</p>
                                <p className="mb-0 ps-3">
                                    <p className="mb-0 text-info border border-success">onClick={"{"}() => alert(){"}"} <span style={{ color: "#5bdb4a" }}>//will be accepted</span></p>
                                </p>
                                <p className="mb-0">{">"}...{"</Button>"}</p>
                            </p>
                            <p className="alert alert-info">Child's event will be accepted!</p>
                        </div>
                        <div className="card-footer text-center">
                            <Button1 onClick={() => alert("Child event is triggered!")}>Login</Button1>
                        </div>
                    </div>
                </div>
                <div className="col-6">
                    <div className="card d-flex mx-auto shadow">
                        <div className="card-header text-center">
                            <h4>Case 2</h4>
                        </div>
                        <div className="card-body mx-3">
                            <p className="fs-5">Spread operator <span className="text-danger">before</span> onClick event</p>
                            <p className="code">
                                <p className="mb-0" style={{ color: "#8bb885" }}>// this is the parent</p>
                                <p className="mb-0">{"<button"}</p>
                                <p className="mb-0 ps-3">
                                    <p className="mb-0 text-warning">{"{"}...props{"}"}</p>
                                    <p className="mb-0 text-info">onClick={"{"}() => alert(){"}"}</p>
                                </p>
                                <p>{">"}...{"</button>"}</p>
                                <p className="mb-0 border-top pt-3 border-light" style={{ color: "#8bb885" }}>// this is the child</p>
                                <p className="mb-0">{"<Button"}</p>
                                <p className="mb-0 ps-3">
                                    <p className="mb-0 text-info border border-danger">onClick={"{"}() => alert(){"}"} <span style={{ color: "#fc5d5d" }}>// will be ignored</span></p>
                                </p>
                                <p className="mb-0">{">"}...{"</Button>"}</p>
                            </p>
                            <p className="alert alert-danger">Child's event won't be accepted!</p>
                        </div>
                        <div className="card-footer text-center">
                            <Button2 onClick={() => alert("Child event is triggered!")}>Login</Button2>
                        </div>
                    </div>
                </div>
            </div>
        </div >
    );
}