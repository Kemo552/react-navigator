import { Link } from "react-router-dom";

function Navbar(props) {
    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4">
            <a className="navbar-brand" href="4">React App</a>
            <button className="navbar-toggler" type="button" data-toggle="collapse" data-target="/navbarNavDropdown" aria-controls="navbarNavDropdown" aria-expanded="false" aria-label="Toggle navigation">
                <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse justify-content-between" id="navbarNavDropdown">
                <ul className="navbar-nav mr-auto">
                    <li className="nav-item">
                        <Link className={`nav-link ${props.cls}`} to="/home">Home</Link>
                    </li>
                    <li className="nav-item">
                        <Link className='nav-link' to="/about-us">About us</Link>
                    </li>
                    <li className="nav-item">
                        <Link className='nav-link' to="/info">About this lesson</Link>
                    </li>
                </ul>
                <ul className="navbar-nav">
                    <li className="nav-item">
                        <Link className='btn btn-primary' to="/documentation">Documentation</Link>
                    </li>
                </ul>
            </div>
        </nav >
    );
}
export default Navbar;