import { Link } from "react-router-dom";
import CodeBlock from "./components/CodeBlock";

function Info() {
    return (
        <div className="p-5">
            <div className="justify-content-between navbar">
                <h2>About this lesson: <span className="text-primary">/context</span> branch</h2>
                <CodeBlock code="git checkout context" braces="cmd" />
            </div>
            <hr></hr>
            <div className="container mt-5">
                <h3 className="mb-5">This branch is created to understand <span className="text-bg-success fw-bold px-1 fst-italic">Context</span> in React.js</h3>
                <ul className="d-grid gap-5">
                    <li>
                        <h3>What is context and why do we use it?</h3>
                        <p>Context is a built-in feature that lets you share data across components without passing props manually at every level (a problem often called “prop drilling”).</p>
                        <p>Context provides a way to create global-like data that any component in your component tree can access.</p>
                        <p>We use Context to:</p>
                        <ul>
                            <li><b>Avoid Prop Drilling</b> Passing data through many layers of components can get messy and hard to maintain. Context lets you skip intermediate components entirely.</li>
                            <li><b>Share Global Data Easily</b>
                                <span>Useful for data that many components need, like:</span>
                                <ul>
                                    <li>Logged-in user info</li>
                                    <li>Theme (dark/light mode)</li>
                                    <li>Language/localization</li>
                                    <li>Authentication state</li>
                                </ul>
                            </li>
                            <li><b>Cleaner & More Maintainable Code</b> Components become less tightly coupled since they don’t depend on props being passed down correctly.</li>
                        </ul>
                        <hr></hr>
                    </li>
                    <li>
                        <h3 className="mb-3">How does Context actually work?</h3>
                        <p>
                            Instead of having multiple copies for the same state in each component (which could get out of sync), React suggests <b>creating a global state</b> to share between desired components.</p>
                        <p>
                            <span className="fw-bold">To better understand</span> how it works, consider the following examples:
                            <ol>
                                <li>
                                    <b>Restaurant System (Sharing Menu Data)</b>
                                    <p>
                                        <span>In a restaurant application, we may need to share a list of meals between multiple components. For instance:</span>
                                        <ul>
                                            <li><b>MealsList</b> Displays the full menu (list of meals).</li>
                                            <li><b>MealsCount</b>Shows the total number of meals available for the day.</li>
                                        </ul>
                                    </p>
                                    <span>Instead of passing the meals data through multiple intermediate components, Context allows both components to access the same shared data directly, keeping the code clean and easier to maintain.</span>
                                </li>
                                <li className="border-top mt-2 pt-2">
                                    <b>User Authentication (Sharing Logged-in User Data)</b>
                                    <p>
                                        <span>In most websites, a navigation bar includes a section for the logged-in user. User information is often needed across different parts of the application. For example:</span>
                                        <ul>
                                            <li><b>Navbar</b> displays the user’s name or avatar.</li>
                                            <li><b>Profile</b> page needs the same user data to show detailed information.</li>
                                        </ul>
                                    </p>
                                    <span>With Context, the logged-in user’s data can be stored in one place and accessed by any component (like Navbar or Profile) across different pages, without repeatedly passing it as props.</span>
                                </li>
                            </ol>
                        </p>
                        <hr></hr>
                        <h3>How can we implement this thing?</h3>
                        <ul className="d-grid gap-4 list-unstyled">
                            <li>
                                <h5>The first <span className="text-success fw-bold">{"<Example />"}</span> inside components folder</h5>
                                <p>First, we need to define a <span className="text-success fw-bold">MealsContext</span> inside context folder</p>
                                <p className="alert alert-info">I have created an array <span className="bg-primary text-white px-1">list_of_meals</span> inside this context to provide meals for this example, but in real life all websites get data from database through backend!</p>
                                <p className="code">
                                    <p className="mb-0">const <span className="text-white bg-primary">list_of_meals</span> = ["Pizza margherita", "Burger King", "Lasagna with cottage cheese"];</p>
                                    <p className="mb-0">const <span className="text-info">MealsContext</span> = createContext();</p>
                                    <p>...</p>
                                    <p className="mb-0">const <span className="text-warning">MealsProvider</span>{" = ({"}<span className="bg-danger text-white">children</span>{"}) => {"}</p>
                                    <p className="mb-0 ps-3">
                                        <p className="mb-0">const <span className="text-dark bg-light">[meals]</span> = useState(<span className="text-white bg-primary">list_of_meals</span>);</p>
                                        <p className="mb-0">return (</p>
                                        <p className="ps-3 mb-0">
                                            <p className="mb-0"><span className="text-info">{"<"}MealsContext</span><span className="border border-danger border-2">.Provider</span> value={"{{"}<span className="bg-light text-dark">meals</span>{"}}"}<span className="text-info">{">"}</span></p>
                                            <p className="mb-0 ps-3">
                                                <p className="mb-0"><span className="bg-danger text-white">{"{children}"}</span></p>
                                            </p>
                                            <p className="mb-0"><span className="text-info">{"</MealsContext>"}</span></p>
                                        </p>
                                        <p>);</p>
                                    </p>
                                    <p>{"}"}</p>
                                    <p>export const <span className="text-dark bg-warning">useMealsContext</span>{" = () => useContext("}<span className="text-info">MealsContext</span>);</p>
                                    <p>export default <span className="text-warning">MealsProvider</span>;</p>
                                </p>
                                <p>
                                    Now, inside components folder we define components that uses this provider (in this example: MealsList & MealsCounter).
                                </p>
                                <p className="code">
                                    <p className="pb-0 pt-2 mb-1" style={{ color: "#b1b1b1" }}>{"// 1. MealsList.js"}</p>
                                    <p className="mb-0">export const <span className="bg-danger text-white">MealsList</span>{" = () => {"}</p>
                                    <p className="mb-0 ps-3">
                                        <p className="mb-0">const <span className="text-dark bg-light">{"{meals}"}</span> = <span className="text-dark bg-warning">useMealsContext</span></p>
                                        <p className="mb-0">return (</p>
                                        <p className="ps-3 mb-0">
                                            <p className="mb-0">{"<ul>"}</p>
                                            <p className="mb-0 ps-3">
                                                <p className="mb-0">{"{"}</p>
                                                <p className="mb-0 ps-3">
                                                    <p className="mb-0"><span className="text-dark bg-light">{"meals"}</span>.map((<span className="bg-success text-white fw-bold">meal</span>, index) {"=> ("}</p>
                                                    <p className="mb-0 ps-3">
                                                        <p className="mb-0">{"<li "} key={"{index}>"}</p>
                                                        <p className="mb-0 ps-3"><span className="bg-success text-white fw-bold">{"{meal}"}</span></p>
                                                        <p className="mb-0">{"</li>"}</p>
                                                    </p>
                                                    <p className="mb-0">{"))"}</p>
                                                </p>
                                                <p className="mb-0">{"}"}</p>
                                            </p>
                                            <p className="mb-0">{"</ul>"}</p>
                                        </p>
                                        <p>);</p>
                                    </p>
                                    <p>{"}"}</p>
                                    <p className="border-top pt-2 mt-3" style={{ color: "#b1b1b1" }}>{"// 2. MealsCounter.js"}</p>
                                    <p className="mb-0">export const <span className="bg-danger text-white">MealsCounter</span>{" = () => {"}</p>
                                    <p className="mb-0 ps-3">
                                        <p className="mb-0">const <span className="text-dark bg-light">{"{meals}"}</span> = <span className="text-dark bg-warning">useMealsContext</span></p>
                                        <p className="mb-0">return (</p>
                                        <p className="ps-3 mb-0">
                                            <p className="mb-0">{"<p>"}</p>
                                            <p className="mb-0 ps-3">
                                                <p className="mb-0 ps-3">Number of meals for today: <span className="bg-light text-dark">{"{meal.length}"}</span></p>
                                            </p>
                                            <p className="mb-0">{"</p>"}</p>
                                        </p>
                                        <p>);</p>
                                    </p>
                                    <p>{"}"}</p>
                                </p>
                                <p>Inside Example component, we wrapped each component that needs meals list with MealsProvider</p>
                                <p className="code">
                                    <p className="mb-0">const <span className="text-warning">Example</span>{" = () => {"}</p>
                                    <p className="mb-0 ps-3">
                                        <p className="mb-0">return (</p>
                                        <p className="mb-0 ps-3">
                                            <p className="mb-0"><span className="text-warning">{"<MealsProvider>"}</span></p>
                                            <p className="mb-0 ps-3">
                                                <p className="mb-0"><span className="bg-danger text-white">{"<MealsList />"}</span></p>
                                                <p className="mb-0"><span className="bg-danger text-white">{"<MealsCounter />"}</span></p>
                                            </p>
                                            <p className="mb-0"><span className="text-warning">{"</MealsProvider>"}</span></p>
                                        </p>
                                    </p>
                                    <p>{")}"}</p>
                                    <p className="mt-2 border-top pt-2">Visit this page to see the result: <Link className='btn btn-success' to="/example">Example</Link></p>
                                </p>
                            </li>
                            <li className="border-top pt-2">
                                <h5>The second <span className="text-success fw-bold">{"<Example2 />"}</span> inside components folder</h5>
                                <p>First, we need to define a <span className="text-success fw-bold">UserContext</span> inside context folder</p>
                                <p className="alert alert-info">I have created a state for <span className="bg-primary text-white px-1">user</span> inside this context, and again in real life all websites get data from database through backend!</p>
                                <p className="code">
                                    <p className="mb-0">const <span className="text-info">UserContext</span> = createContext();</p>
                                    <p>...</p>
                                    <p className="mb-0">const <span className="text-warning">UserProvider</span>{" = ({"}<span className="bg-danger text-white">children</span>{"}) => {"}</p>
                                    <p className="mb-0 ps-3">
                                        <p className="mb-0">const <span className="text-white bg-primary">[user]</span> = useState({"{name: 'John Doe'"});</p>
                                        <p className="mb-0">return (</p>
                                        <p className="ps-3 mb-0">
                                            <p className="mb-0"><span className="text-info">{"<"}UserContext</span><span className="border border-danger border-2">.Provider</span> value={"{{"}<span className="bg-light text-dark">user</span>{"}}"}<span className="text-info">{">"}</span></p>
                                            <p className="mb-0 ps-3">
                                                <p className="mb-0"><span className="bg-danger text-white">{"{children}"}</span></p>
                                            </p>
                                            <p className="mb-0"><span className="text-info">{"</UserContext>"}</span></p>
                                        </p>
                                        <p>);</p>
                                    </p>
                                    <p>{"}"}</p>
                                    <p>export const <span className="text-dark bg-warning">useUserContext</span>{" = () => useContext("}<span className="text-info">UserContext</span>);</p>
                                    <p>export default <span className="text-warning">UserProvider</span>;</p>
                                </p>
                                <p>
                                    Now, inside components folder we have already defined Navbar, and Profile page will be defined inside the Example2 component.
                                </p>
                                <p>So, basically all we have to do now is to call those components inside Example2</p>
                                <p className="code">
                                    <p className="pt-2 mb-1" style={{ color: "#b1b1b1" }}>{"// Profile page:"}</p>
                                    <p className="mb-0">const <span className="bg-danger text-white">Profile</span>{" = () => {"}</p>
                                    <p className="mb-0 ps-3">
                                        <p className="mb-0">const <span className="text-dark bg-light">{"{user}"}</span> = <span className="text-dark bg-warning">useMealsContext</span></p>
                                        <p className="mb-0">return (</p>
                                        <p className="mb-0 ps-3">
                                            <p className="mb-0">{"<p>"}Full name: {"{"}<span className="text-dark bg-light">user</span>.name{"}"} {"</p>"}</p>
                                            <p className="mb-0">{"<p>"}Email: {"{"}<span className="text-dark bg-light">user</span>.email{"}"} {"</p>"}</p>
                                            <p className="mb-0">{"<p>"}Password: {"{"}<span className="text-dark bg-light">user</span>.password{"}"} {"</p>"}</p>
                                        </p>
                                        <p className="mb-0">);</p>
                                    </p>
                                    <p>{"}"}</p>
                                    <p className="border-top pt-2 mb-1" style={{ color: "#b1b1b1" }}>{"// Navbar(modify):"}</p>
                                    <p className="pt-1 mb-0" style={{ color: "#8eb96a" }}>{"// We need to call user using useUserContext as follows: "}</p>
                                    <p className="mb-0">const <span className="text-dark bg-light">{"{user}"}</span> = <span className="text-dark bg-warning">useMealsContext</span></p>
                                    <p>...</p>
                                    <p className="pt-1 mb-0" style={{ color: "#8eb96a" }}>{"// Now we use the user object as we need: "}</p>
                                    <p className="mb-0">{"<p>"}Hello, {"{"}<span className="text-dark bg-light">user</span>.name{"}"} {"</p>"}</p>
                                    <p>...</p>
                                    <p className="border-top pt-2 mb-1" style={{ color: "#b1b1b1" }}>{"// Example2:"}</p>
                                    <p className="mb-0">const <span className="text-warning">Example2</span>{" = () => {"}</p>
                                    <p className="mb-0 ps-3">
                                        <p className="mb-0"><span className="text-warning">{"<UserProvider>"}</span></p>
                                        <p className="mb-0 ps-3">
                                            <p className="mb-0"><span className="bg-danger text-white">{"<Navbar />"}</span></p>
                                            <p className="mb-0"><span className="bg-danger text-white">{"<Profile />"}</span></p>
                                        </p>
                                        <p className="mb-0"><span className="text-warning">{"</UserProvider>"}</span></p>
                                    </p>
                                    <p>{")}"}</p>
                                    <p className="mt-2 border-top pt-2">Visit this page to see the result: <Link className='btn btn-success' to="/example-2">Example2</Link></p>
                                </p>
                            </li>
                        </ul>
                    </li>
                </ul>
                <p className="alert alert-info pb-0 ps-5">
                    <span>When using Context, any component that needs access to the global state should:</span>
                    <ol>
                        <li>Call the Context inside it. -- ex: <span className="fst-italic px-1 py-0 code">const {"{meals}"} = useMealsContext();</span></li>
                        <li>Be wrapped with a Context Provider inside parent component. -- ex: <span className="fst-italic px-1 py-0 code">{"<MealsProvider>"}...{"</MealsProvider>"}</span></li>
                    </ol>
                </p>
                <p>And that’s all!</p>
            </div>
        </div>
    );
}
export default Info;