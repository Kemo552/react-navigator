import React, { useRef, useState } from "react";

export default function Example2() {
    const inputRef = useRef(null);
    const [result, setResult] = useState(0);

    const add = (e) => {
        e.preventDefault();
        setResult((result) => result + Number(inputRef.current.value));
    }

    const substract = (e) => {
        e.preventDefault();
        setResult((result) => result - Number(inputRef.current.value));
    }

    const multiply = (e) => {
        e.preventDefault();
        setResult((result) => result * Number(inputRef.current.value));
    }

    const divide = (e) => {
        e.preventDefault();
        setResult((result) => result / Number(inputRef.current.value));
    }

    const clearInput = (e) => {
        e.preventDefault();
        inputRef.current.value = 0;
    }

    const resetResult = (e) => {
        e.preventDefault();
        setResult((previous) => previous * 0);
    }

    return (
        <div className="container py-5">
            <h3 className="pb-3">This example shows how do useRef() works in React.js</h3>
            <p>Simple calculator uses refrence</p>
            <form className="d-flex flex-column gap-2 mx-auto p-5 border bg-dark" style={{ maxWidth: "25rem" }}>
                <span className={"p-2 text-white text-end border-bottom"}>Casio Calculator</span>
                <span className={"p-2 bg-white border text-center rounded fw-bold"}>{result}</span>
                <input
                    pattern="[0-9]"
                    ref={inputRef}
                    type='number'
                    placeholder='Type a number'
                    className={"form-control rounded"}
                />
                <div className="btn-group gap-2">
                    <button className={"btn btn-success rounded"} onClick={add}>+</button>
                    <button className={"btn btn-success rounded"} onClick={substract}>-</button>
                </div>
                <div className="btn-group gap-2">
                    <button className={"btn btn-success rounded"} onClick={multiply}>x</button>
                    <button className={"btn btn-success rounded"} onClick={divide}>/</button>
                </div>
                <button className={"btn btn-outline-danger rounded"} onClick={clearInput}>C</button>
                <button className={"btn btn-danger rounded"} onClick={resetResult}>AC</button>
            </form>
        </div>
    );
}