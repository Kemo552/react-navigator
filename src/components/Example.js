import React, { useState } from "react";

const Button = ({ children, background, setShow }) => {
    return (
        <button className={`btn btn-${background}`} onClick={() => setShow(false)}>
            {children}
        </button>
    );
}

const DeleteButton = ({ setShow }) => {
    return (
        <Button background={"danger"} setShow={setShow}>Delete</Button>
    );
}

const CancelButton = ({ setShow }) => {
    return (
        <Button background={"light"} setShow={setShow}>Cancel</Button>
    );
}

const Modal = ({ show, setShow }) => {
    if (!show) return null
    return (
        <div>
            <div className="modal fade show d-block" tabIndex="-1">
                <div className="modal-dialog">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h5 className="modal-title">Modal title</h5>
                            <button
                                className="btn-close"
                                onClick={() => setShow(false)}
                            ></button>
                        </div>
                        <div className="modal-body">
                            <p>Do you really want to delete this thing?</p>
                        </div>
                        <div className="modal-footer">
                            <CancelButton setShow={setShow} />
                            <DeleteButton setShow={setShow} />
                        </div>
                    </div>
                </div>
            </div>
            <div className="modal-backdrop fade show"></div>
        </div>
    );
}

export default function Example() {
    const [show, setShow] = useState(false);

    return (
        <div className="container py-5">
            <h3 className="pb-3">This example shows how do containment works in React.js</h3>
            <p>Click this button to pop-up the modal</p>
            <button type="button" class="btn btn-primary" data-toggle="modal" onClick={() => setShow(true)}>
                Launch demo modal
            </button>
            <Modal show={show} setShow={setShow} />
        </div>
    );
}