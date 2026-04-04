import { useEffect, useState } from "react";

export default function ToggleButton() {
    const [toggle, setToggle] = useState(false);

    const changeToggle = () => {
        setToggle(!toggle);
    }

    useEffect(() => {
        document.title = toggle ? "React App - Changed!" : "React App";
    }, [toggle]);

    return (
        <div>
            <button onClick={changeToggle} className="btn btn-success my-3">
                change title of this tab
            </button>
            <p className={toggle ? "alert alert-warning my-2" : "d-none"}>Check the title now!</p>
        </div>
    );
}