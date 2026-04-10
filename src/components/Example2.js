import { UserProvider, useUserContext } from "../context/UserContext";
import Navbar from "./Navbar";

const Profile = () => {
    const { user } = useUserContext();
    return (
        <div className="card my-3">
            <div className="card-header bg-dark px-5">
                <h4 className="text-light">Hello, <span className="fw-bold text-white">{user.name}</span></h4>
            </div>
            <div className="card-body px-5">
                <p className="fst-italic">These are your current data:</p>
                <p>
                    <ul className="list-group">
                        <li className="list-group-item">
                            <span className="border-end pe-3">Full Name</span>
                            <span className="ps-3 fw-bold text-primary">{user.name}</span>
                        </li>
                        <li className="list-group-item">
                            <span className="border-end pe-3">Email</span>
                            <span className="ps-3 fw-bold text-primary">{user.email}</span>
                        </li>
                        <li className="list-group-item">
                            <span className="border-end pe-3">Password</span>
                            <span className="ps-3 fw-bold text-primary">{user.password}</span>
                        </li>
                    </ul>
                </p>
            </div>
        </div>
    );
}

export default function Example2() {
    return (
        <div className="container py-5">
            <h3 className="pb-3">This example shows how Context works in React.js</h3>
            <p>We can use context to make <span className="fw-bold">{"{user}"}</span> as a global variable to use it in mutliple component,
                such as<span className="fw-bold text-success px-1">{"<Navbar />"}, {"<Profile />"}</span>, or somewhere else</p>
            <div>
                <UserProvider>
                    <Navbar cls={"border border-warning border-2 p-1"} />
                    <div className="container bg-white px-5 py-3">
                        <h3 className="alert alert-heading text-center">Profile page</h3>
                        <Profile />
                    </div>
                </UserProvider>
            </div>
        </div>
    );
}