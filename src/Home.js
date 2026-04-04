export default function Home() {
    return (
        <div className="p-5">
            <h2 className="text-center">Welcome to <span className="small">🏠 </span>Home Page</h2>
            <hr></hr>
            <div className="container mt-5">
                <h4>This is a simple <u>HOME</u> page, you can visit it by using the <a className="link-primary text-decoration-none fw-semibold" href="home">/home</a> route</h4>
                <p>Feel free to navigate back to
                    <a className="link-danger mx-1 fw-semibold text-decoration-none" href="/about-us">/about-us</a>
                    <a className="link-danger mx-1 fw-semibold text-decoration-none" href="/info">/info</a>
                    routes in Navbar
                </p>
            </div>
        </div>
    );
}