import { useEffect, useState } from "react";

const withMousePosition = (WrappedComponent) => {
    return (props) => {
        const [position, setPosition] = useState({ x: 0, y: 0 });

        useEffect(() => {
            const handleMousePositionChange = (e) => {
                setPosition({
                    x: e.clientX,
                    y: e.clientY
                });
            };

            window.addEventListener("mousemove", handleMousePositionChange);

            return () => {
                window.removeEventListener("mousemove", handleMousePositionChange);
            };
        }, []);

        return <WrappedComponent {...props} mousePosition={position} />;
    };
}

const PanelMouseLogger = ({ mousePosition }) => {
    if (!mousePosition) return null;

    return (
        <div className="card mx-auto" style={{ maxWidth: "20rem" }}>
            <div className="card-header text-center text-white bg-success">
                <h5>Mouse Tracker</h5>
            </div>
            <div className="card-body d-flex justify-content-around p-2">
                <span className="fs-5 text-center">x: {mousePosition.x}</span>
                <span className="fs-5 text-center">y: {mousePosition.y}</span>
            </div>
        </div>
    );
}

const PanelMouseTracker = withMousePosition(PanelMouseLogger);

export default function Example() {

    return (
        <div className="container py-5">
            <h3 className="pb-3">This example shows how Higher Order Component (HOC) works in React.js</h3>
            <p>We use HOC here to track <span className="fw-bold">mouse position</span> on screen, move your mouse to see action</p>
            <PanelMouseTracker />
        </div >
    );
}