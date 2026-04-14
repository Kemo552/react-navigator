import { useState, useRef, useEffect } from "react";

function ReadMore({ children, collapsedHeight = 20 }) {
    const [expanded, setExpanded] = useState(false);
    const [height, setHeight] = useState(collapsedHeight);
    const contentRef = useRef(null);

    useEffect(() => {
        if (expanded) {
            setHeight(contentRef.current.scrollHeight);
        } else {
            setHeight(collapsedHeight);
        }
    }, [expanded, collapsedHeight]);

    return (
        <div>
            <div
                style={{
                    height: height,
                    overflow: "hidden",
                    transition: "height 0.35s ease",
                }}
            >
                <div ref={contentRef}>
                    {children}
                </div>
            </div>

            <button
                className="btn btn-outline-dark rounded-0 float-end"
                onClick={() => setExpanded(!expanded)}
            >
                {expanded ? "Read less" : "Read more..."}
            </button>
        </div>
    );
}

export default ReadMore;