import { useRef, useState } from "react";

function CodeBlock({ code, dark, braces = "code" }) {
    const codeRef = useRef(null);
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        const text = codeRef.current.innerText;
        navigator.clipboard.writeText(text);

        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
    };

    return (
        <div className={`position-relative code p-2 border rounded ${dark ? "bg-white text-dark border-dark" : "bg-dark text-light border-light"}`}>
            <div>
                <span className="small">{`<${braces} />`}</span>
                <button
                    className={`shadow-sm btn btn-sm position-absolute top-0 end-0 m-1 ${dark ? "btn-dark" : "btn-light"}`}
                    onClick={handleCopy}
                >
                    {copied ? "✔" : "copy"}
                </button>
                <hr className="my-1"></hr>
            </div>

            <pre className="mb-0 ps-1">
                <code ref={codeRef}>{code}</code>
            </pre>
        </div>
    );
}

export default CodeBlock;