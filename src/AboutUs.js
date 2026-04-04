export default function AboutUs() {
    return (
        <div className="p-5">
            <h2 className="text-center">Welcome to <span className="small">❓ </span>About Us Page</h2>
            <hr></hr>
            <div className="container mt-5">
                <h4>This is a simple <u>ABOUT US</u> page, you can visit it by using the <a className="link-primary text-decoration-none fw-semibold" href="about-us">/about-us</a> route</h4>
                <p>Feel free to navigate back to
                    <a className="link-danger mx-1 fw-semibold text-decoration-none" href="/home">/home</a>
                    <a className="link-danger mx-1 fw-semibold text-decoration-none" href="/info">/info</a>
                    routes in Navbar
                </p>
            </div>
        </div>
    );
}