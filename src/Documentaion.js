function Documentaion() {
    return (
        <div className="p-5">
            <h2 className="text-center">Documentation</h2>
            <hr></hr>
            <div className="container mt-5">
                <p>This branch <span className="text-bg-success fw-bold px-1 fst-italic">routing</span> is made to get to know routing inside React.js</p>
                <p>Feel free to navigate
                    <span className="me-2 ms-1"><a className="link-danger fw-semibold text-decoration-none" href="/home">/home</a>,</span>
                    <span className="me-2"><a className="link-danger fw-semibold me-2 text-decoration-none" href="/about-us">/about-us</a>and,</span>
                    <span className="me-2"><a className="link-danger fw-semibold text-decoration-none" href="/info">/info</a></span>
                    routes in Navbar
                </p>
            </div>
        </div>
    );
}
export default Documentaion;