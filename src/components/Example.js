import { useRef } from "react";

export default function Example() {
    const inputRef = useRef(null);

    const focusInput = () => {
        inputRef.current.focus();
    }

    return (
        <div className="container py-5">
            <h3 className="pb-3">This example shows how do useRef() works in React.js</h3>
            <p>Click this button to focus on the input field</p>
            <input id="inp" className="form-control mb-2" style={{ maxWidth: "25rem" }} ref={inputRef} placeholder="Click button to focus" />
            <button className="btn btn-success" onClick={focusInput}>Focus on input field</button>
        </div>
    );
}