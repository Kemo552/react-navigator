import { useState } from "react";
import CodeBlock from "./components/CodeBlock"
import LessonCard from "./components/LessonCard";
import ReadMore from "./components/ReadMore";

function Documentaion() {
    const [collapse, setCollapse] = useState(false);

    const changeCollapse = () => {
        setCollapse(!collapse);
    }

    return (
        <div className="p-5">
            <h2 className="text-center border-bottom border-secondary pb-3 mb-0">Documentation</h2>
            <div className="mt-5">
                <div className="row">
                    <div className="col-md-3 d-none d-md-block">
                        <div>
                            <ol className="list-unstyled">
                                <p className="px-3 mb-0">
                                    <p className="small fw-bold bg-success text-white py-2 text-center mb-0 px-3">Git Commands</p>
                                </p>
                                <p className="px-3 mb-0">
                                    <p className="mb-0 p-3 bg-white">
                                        <p className="small text-secondary fw-bold">#:__Git__Commands</p>
                                        <li className="mb-3 ps-2"><a href="#manage_branches" className="link"><span className="badge bg-secondary rounded-5 me-2">01</span>manage branches</a></li>
                                        <li className="mb-3 ps-2"><a href="#save_work" className="link"><span className="badge bg-secondary rounded-5 me-2">02</span>save work</a></li>
                                        <li className="mb-3 ps-2"><a href="#switch_branches" className="link"><span className="badge bg-secondary rounded-5 me-2">03</span>switching branches</a></li>
                                        <li className="mb-3 ps-2"><a href="#important_note" className="link fw-bold"><span className="badge bg-secondary rounded-5 me-2">04</span>important note</a></li>
                                    </p>
                                </p>

                                <p className="px-3 mb-0 mt-5">
                                    <p className="small fw-bold bg-dark text-white py-2 text-center mb-0 px-3">React Section</p>
                                </p>
                                <p className="px-3 mb-0">
                                    <p className="mb-0 p-3 bg-white">
                                        <p className="small text-secondary fw-bold">#:__React__Section</p>
                                        <li className="mb-3 ps-2"><a href="#branch_structure" className="link"><span className="badge bg-secondary rounded-5 me-2">01</span>Branch structure</a></li>
                                        <li className="mb-3 ps-2"><a href="#recommended_path" className="link"><span className="badge bg-secondary rounded-5 me-2">02</span>Recommended path</a></li>
                                        <p className="small text-secondary fw-bold mt-5 border-top pt-3">#:__React__Navigator</p>
                                        <li className="mb-3 ps-2"><a href="#use_state" className="link"><span className="badge bg-secondary rounded-5 me-2">01</span>useState hook</a></li>
                                        <li className="mb-3 ps-2"><a href="#lift_state_up" className="link"><span className="badge bg-secondary rounded-5 me-2">02</span>Lifting state up</a></li>
                                        <li className="mb-3 ps-2"><a href="#use_effect" className="link"><span className="badge bg-secondary rounded-5 me-2">03</span>useEffect hook</a></li>
                                        <li className="mb-3 ps-2"><a href="#use_reducer" className="link"><span className="badge bg-secondary rounded-5 me-2">04</span>useReducer hook</a></li>
                                        <li className="mb-3 ps-2"><a href="#use_ref" className="link"><span className="badge bg-secondary rounded-5 me-2">05</span>useRef hook</a></li>
                                        <li className="mb-3 ps-2"><a href="#containment" className="link"><span className="badge bg-secondary rounded-5 me-2">06</span>Containment</a></li>
                                        <li className="mb-3 ps-2"><a href="#props_order" className="link"><span className="badge bg-secondary rounded-5 me-2">07</span>Props order</a></li>
                                        <li className="mb-3 ps-2"><a href="#clone_element" className="link"><span className="badge bg-secondary rounded-5 me-2">08</span>cloneElement</a></li>
                                        <li className="mb-3 ps-2"><a href="#context" className="link"><span className="badge bg-secondary rounded-5 me-2">09</span>Context</a></li>
                                        <li className="mb-3 ps-2"><a href="#hoc" className="link"><span className="badge bg-secondary rounded-5 me-2">10</span>HOC</a></li>
                                        <li className="mb-3 ps-2"><a href="#routing" className="link"><span className="badge bg-secondary rounded-5 me-2">11</span>Routing</a></li>
                                    </p>
                                </p>
                            </ol>
                        </div>
                    </div>
                    <div className="d-sm-none">
                        <div>
                            <ol className={`list-unstyled border-bottom border-secondary pb-3 ${collapse ? "d-none" : "d-block"}`}>
                                <p className="px-3 mb-0">
                                    <p className="small fw-bold bg-success text-white py-2 text-center mb-0 px-3">Git Commands</p>
                                </p>
                                <p className="px-3 mb-0">
                                    <p className="mb-0 p-3 bg-white">
                                        <p className="small text-secondary fw-bold">#:__Git__Commands</p>
                                        <li className="mb-3 ps-2"><a href="#manage_branches" className="link"><span className="badge bg-secondary rounded-5 me-2">01</span>manage branches</a></li>
                                        <li className="mb-3 ps-2"><a href="#save_work" className="link"><span className="badge bg-secondary rounded-5 me-2">02</span>save work</a></li>
                                        <li className="mb-3 ps-2"><a href="#switch_branches" className="link"><span className="badge bg-secondary rounded-5 me-2">03</span>switching branches</a></li>
                                        <li className="mb-3 ps-2"><a href="#important_note" className="link fw-bold"><span className="badge bg-secondary rounded-5 me-2">04</span>important note</a></li>
                                    </p>
                                </p>

                                <p className="px-3 mb-0 mt-5">
                                    <p className="small fw-bold bg-dark text-white py-2 text-center mb-0 px-3">React Section</p>
                                </p>
                                <p className="px-3 mb-0">
                                    <p className="mb-0 p-3 bg-white">
                                        <p className="small text-secondary fw-bold">#:__React__Section</p>
                                        <li className="mb-3 ps-2"><a href="#branch_structure" className="link"><span className="badge bg-secondary rounded-5 me-2">01</span>Branch structure</a></li>
                                        <li className="mb-3 ps-2"><a href="#recommended_path" className="link"><span className="badge bg-secondary rounded-5 me-2">02</span>Recommended path</a></li>
                                        <p className="small text-secondary fw-bold mt-5 border-top pt-3">#:__React__Navigator</p>
                                        <li className="mb-3 ps-2"><a href="#use_state" className="link"><span className="badge bg-secondary rounded-5 me-2">01</span>useState hook</a></li>
                                        <li className="mb-3 ps-2"><a href="#lift_state_up" className="link"><span className="badge bg-secondary rounded-5 me-2">02</span>Lifting state up</a></li>
                                        <li className="mb-3 ps-2"><a href="#use_effect" className="link"><span className="badge bg-secondary rounded-5 me-2">03</span>useEffect hook</a></li>
                                        <li className="mb-3 ps-2"><a href="#use_reducer" className="link"><span className="badge bg-secondary rounded-5 me-2">04</span>useReducer hook</a></li>
                                        <li className="mb-3 ps-2"><a href="#use_ref" className="link"><span className="badge bg-secondary rounded-5 me-2">05</span>useRef hook</a></li>
                                        <li className="mb-3 ps-2"><a href="#containment" className="link"><span className="badge bg-secondary rounded-5 me-2">06</span>Containment</a></li>
                                        <li className="mb-3 ps-2"><a href="#props_order" className="link"><span className="badge bg-secondary rounded-5 me-2">07</span>Props order</a></li>
                                        <li className="mb-3 ps-2"><a href="#clone_element" className="link"><span className="badge bg-secondary rounded-5 me-2">08</span>cloneElement</a></li>
                                        <li className="mb-3 ps-2"><a href="#context" className="link"><span className="badge bg-secondary rounded-5 me-2">09</span>Context</a></li>
                                        <li className="mb-3 ps-2"><a href="#hoc" className="link"><span className="badge bg-secondary rounded-5 me-2">10</span>HOC</a></li>
                                        <li className="mb-3 ps-2"><a href="#routing" className="link"><span className="badge bg-secondary rounded-5 me-2">11</span>Routing</a></li>
                                    </p>
                                </p>
                            </ol>
                        </div>
                        <button className="btn btn-outline-dark mx-auto" onClick={changeCollapse}>{collapse ? "Open" : "Close"} navigation bar</button>
                        <hr></hr>
                    </div>
                    <div className="col-lg-9 col-md-9 col-sm-12 px-5">
                        <div className="row py-3">
                            <h2>#:__Git__Commands</h2>
                        </div>

                        {/* Getting started */}
                        <div className="row py-3">
                            <h4 className="text-success mb-4">Project Idea</h4>
                            <div>
                                <p className="fw-semibold">This project is designed to teach core React concepts step by step.</p>
                                <p>Each lesson lives in its own Git branch, and you switch between lessons by changing branches.</p>
                                <p className="border px-3 py-2 bg-white rounded">👉 Think of each branch as a separate mini-project focused on one concept.</p>
                            </div>
                        </div>

                        {/* Git commands */}
                        <div className="row border-top py-3">
                            <h4 className="text-success mb-4">Git commands (CI/CD)</h4>
                            <div>
                                <p className="fw-semibold">Those are the main commands we are going to rely on during this path:</p>
                                <p className="mb-1" id="manage_branches"><span className="small bg-dark text-light px-2 py-1 rounded-top">i. manage branches</span></p>
                                <table class="table table-dark">
                                    <thead>
                                        <tr>
                                            <th scope="col">command</th>
                                            <th scope="col">brief</th>
                                            <th scope="col">full cmd</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <td><span className="small bg-secondary fw-bold px-1 ms-1 rounded code">branch</span></td>
                                            <td>See all branches</td>
                                            <td><CodeBlock code={`git branch`} dark={false} /></td>
                                        </tr>
                                        <tr>
                                            <td>
                                                <span className="small bg-secondary fw-bold px-1 ms-1 rounded code">switch</span> /
                                                <span className="small bg-secondary fw-bold px-1 ms-1 rounded code me-1">checkout</span>
                                                <span className="fst-italic text-warning">branch-name</span>
                                            </td>
                                            <td>Switch to another branch</td>
                                            <td>
                                                <CodeBlock code={`git switch use_state`} dark={false} />
                                                <p className="text-center mb-0 fst-italic text-info">or</p>
                                                <CodeBlock code={`git checkout use_state`} dark={false} />
                                            </td>
                                        </tr>
                                        <tr>
                                            <td>
                                                <span className="small bg-secondary fw-bold px-1 ms-1 rounded code me-1">switch</span>
                                                <span className="fst-italic text-warning">branch-name</span>
                                            </td>
                                            <td>Creating Your Own Branch</td>
                                            <td>
                                                <CodeBlock code={`git switch -b example_branch`} dark={false} />
                                                <p className="text-center mb-0 fst-italic text-info">or</p>
                                                <CodeBlock code={`git checkout -b example_branch`} dark={false} />
                                            </td>
                                        </tr>
                                        <tr>
                                            <td><span className="small bg-secondary fw-bold px-1 ms-1 rounded code">delete</span></td>
                                            <td>Delete a branch</td>
                                            <td><CodeBlock code={`git branch -D example_branch`} dark={false} /></td>
                                        </tr>
                                    </tbody>
                                </table>

                                <p className="mb-1" id="save_work"><span className="small bg-dark text-light px-2 py-1 rounded-top">ii. save work</span></p>
                                <table class="table table-dark">
                                    <thead>
                                        <tr>
                                            <th scope="col">command</th>
                                            <th scope="col">brief</th>
                                            <th scope="col">full cmd</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <td><span className="small bg-secondary fw-bold px-1 ms-1 rounded code">add</span></td>
                                            <td>Add changes to staging area.</td>
                                            <td><CodeBlock code={`git add .`} dark={false} /></td>
                                        </tr>
                                        <tr>
                                            <td><span className="small bg-secondary fw-bold px-1 ms-1 rounded code">commit</span></td>
                                            <td>Commit changes with custom message.</td>
                                            <td><CodeBlock code={`git commit -m "Lesson complelted!"`} dark={false} /></td>
                                        </tr>
                                    </tbody>
                                </table>

                                <p className="alert alert-primary">👇 This is so important if you want to switch between branches with <b>uncommited changes</b></p>
                                <p className="mb-1" id="switch_branches"><span className="small bg-dark text-light px-2 py-1 rounded-top">iii. switching branches with uncommitted changes</span></p>
                                <table class="table table-dark">
                                    <thead>
                                        <tr>
                                            <th scope="col">command</th>
                                            <th scope="col">brief</th>
                                            <th scope="col">full cmd</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <td><span className="small bg-secondary fw-bold px-1 ms-1 rounded code">stash</span></td>
                                            <td>Save changes temporary.</td>
                                            <td>
                                                <CodeBlock code={`git stash`} dark={false} />
                                                <p className="text-center mb-1 fst-italic text-warning small py-2">👇 Now you're free to switch to other branches</p>
                                                <CodeBlock code={`git switch use_state`} dark={false} />
                                            </td>
                                        </tr>
                                        <tr>
                                            <td><span className="small bg-secondary fw-bold px-1 ms-1 rounded code">stash -u</span></td>
                                            <td>Save changes temporary (include uncommited changes!).</td>
                                            <td>
                                                <CodeBlock code={`git stash -u`} dark={false} />
                                            </td>
                                        </tr>
                                        <tr>
                                            <td><span className="small bg-secondary fw-bold px-1 ms-1 rounded code">stash pop</span></td>
                                            <td>Restore temporary saved changes.</td>
                                            <td>
                                                <CodeBlock code={`git stash pop`} dark={false} />
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        <hr></hr>
                        {/* Important Note */}
                        <div className="row py-3 mt-2 alert bg-white border border-danger shadow" id="important_note">
                            <h4 className="mb-4">⚠ Important Note</h4>
                            <div className="px-4">
                                <p className="fw-semibold">⛔ DO NOT MERGE BRANCHES</p>
                                <h5>Why?</h5>
                                <p>All branches share the same structure:</p>
                                <p className="code rounded px-5">
                                    <p className="mb-0">src/</p>
                                    <p className="mb-0 ps-5">
                                        <p className="mb-0">components/</p>
                                        <p className="ps-5">
                                            <p className="mb-0">| Example1.js</p>
                                            <p className="mb-0">| Example2.js</p>
                                            <p className="mb-0">| Footer.js</p>
                                            <p className="mb-0">| Navbar.js</p>
                                        </p>
                                        <p className="mb-0">| Home.js</p>
                                        <p className="mb-0">| Info.js</p>
                                    </p>
                                </p>
                                <p>But their content <span className="fw-bold fst-italic">is different per lesson.</span></p>
                            </div>
                            <div className="px-4">
                                <span>👉 Merging branches will cause:</span>
                                <ul>
                                    <li>massive conflicts</li>
                                    <li>overwritten lessons</li>
                                    <li>broken examples</li>
                                </ul>
                            </div>
                            <div className="px-4 alert alert-success border">
                                <p className="mb-1">✔️ Treat each branch as:</p>
                                <p className="border-start border-3 border-success px-2 mb-0">an independent lesson, not something to combine</p>
                            </div>
                        </div>

                        <hr></hr>
                        <div className="row py-3">
                            <h2>#:__React__Section</h2>
                        </div>

                        {/* Branch structure */}
                        <div className="row py-3" id="branch_structure">
                            <h4 className="text-success mb-4">Branch structure</h4>
                            <div>
                                <p className="fw-semibold">Inside this project we have 11 branches, each branch represents a topic:
                                    <table className="table mt-3">
                                        <tbody>
                                            <tr>
                                                <td>useState</td>
                                                <td>lift state up</td>
                                                <td>props order</td>
                                                <td>cloneElement</td>
                                            </tr>
                                            <tr>
                                                <td>useEffect</td>
                                                <td>useRef</td>
                                                <td>containment</td>
                                                <td>context</td>
                                            </tr>
                                            <tr>
                                                <td>useReducer</td>
                                                <td>HOC</td>
                                                <td>routing</td>
                                                <td></td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </p>
                            </div>
                        </div>

                        {/* Recommended path */}
                        <div className="row border-top py-3" id="recommended_path">
                            <h4 className="text-success mb-4">Recommended Learning Order</h4>
                            <div>
                                <p className="alert alert-primary">🎯 Follow this order for the best understanding: (Begginer & Intermediate level)</p>
                                <table class="table table-dark">
                                    <thead>
                                        <tr>
                                            <th scope="col"></th>
                                            <th scope="col">Lesson</th>
                                            <th scope="col">Branch</th>
                                            <th scope="col">Brief</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <th scope="row">1</th>
                                            <td>useState hook</td>
                                            <td>@use_state</td>
                                            <td>basic state management</td>
                                        </tr>
                                        <tr>
                                            <th scope="row">2</th>
                                            <td>hook</td>
                                            <td>@lift_state_up</td>
                                            <td>sharing state between components</td>
                                        </tr>
                                        <tr>
                                            <th scope="row">3</th>
                                            <td>useEffect hook</td>
                                            <td>@use_effect</td>
                                            <td>side effects and lifecycle</td>
                                        </tr>
                                        <tr>
                                            <th scope="row">4</th>
                                            <td>useReducer hook</td>
                                            <td>@use_reducer</td>
                                            <td>advanced state logic</td>
                                        </tr>
                                        <tr>
                                            <th scope="row">5</th>
                                            <td>useRef hook</td>
                                            <td>@use_ref</td>
                                            <td>DOM references and persistent values</td>
                                        </tr>
                                        <tr>
                                            <th scope="row">6</th>
                                            <td>Containment</td>
                                            <td>@containment</td>
                                            <td>component composition (children)</td>
                                        </tr>
                                        <tr>
                                            <th scope="row">7</th>
                                            <td>Props order</td>
                                            <td>@props_order</td>
                                            <td>passing and structuring props</td>
                                        </tr>
                                        <tr>
                                            <th scope="row">8</th>
                                            <td>cloneElement</td>
                                            <td>@clone_element</td>
                                            <td>advanced component manipulation</td>
                                        </tr>
                                        <tr>
                                            <th scope="row">9</th>
                                            <td>Context</td>
                                            <td>@context</td>
                                            <td>global state sharing</td>
                                        </tr>
                                        <tr>
                                            <th scope="row">10</th>
                                            <td>HOC</td>
                                            <td>@higher_order_component</td>
                                            <td>higher-order components</td>
                                        </tr>
                                        <tr>
                                            <th scope="row">11</th>
                                            <td>Routing</td>
                                            <td>@routing</td>
                                            <td>navigation between pages</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        <hr></hr>
                        <div className="row py-3">
                            <h2>#:__React__Navigator</h2>
                        </div>

                        {/* useState */}
                        <span className="hidden" id="use_state"></span>
                        <LessonCard snippet={`git switch use_state`} lessonName="1. useState hook">
                            <ReadMore>
                                <div>
                                    <h5>What is useState() hook and why do we use it?</h5>
                                    <p>useState() is one of the most fundamental hooks in React. It allows you to add state to functional components, which wasn’t possible before hooks were introduced. Let’s break it down carefully.</p>
                                    <p>useState() is a function provided by React:
                                        <ol>
                                            <li>It lets you store and manage data that can change over time in a component.</li>
                                            <li>When the state changes, the component re-renders automatically to reflect the new data.</li>
                                        </ol>
                                    </p>
                                    <p>We use useState hook for:
                                        <ul>
                                            <li><b>Dynamic UI:</b>  Components can display changing data (like counters, form inputs, toggles).</li>
                                            <li><b>Reactivity:</b> When state changes via setCount, React automatically re-renders the component.</li>
                                            <li><b>Cleaner code:</b> Avoids the need for class components just to use this.state.</li>
                                            <li><b>Multiple states:</b> You can call useState() multiple times for different pieces of state.</li>
                                        </ul>
                                    </p>
                                </div>
                            </ReadMore>
                        </LessonCard>

                        {/* Lift state up */}
                        <span className="hidden" id="lift_state_up"></span>
                        <LessonCard snippet={`git switch lift_state_up`} lessonName="2. Lifting state up">
                            <ReadMore>
                                <div>
                                    <h6>What is lifting state up and why do we use it?</h6>
                                    <p>If multiple components need the same data, move the state to their closest common parent and pass it down as props. This is “lifting state up.”</p>
                                    <p>We lift state up because:</p>
                                    <ul>
                                        <li><b>Single source of truth:</b> Only one component owns the state, making the app predictable.</li>
                                        <li><b>Data consistency:</b> Child components don’t get out of sync with each other.</li>
                                        <li><b>Simpler communication:</b> Instead of children talking to each other directly, they communicate via the parent.</li>
                                        <li><b>Easier debugging:</b> Since the state lives in one place, tracking changes is straightforward.</li>
                                    </ul>
                                </div>
                            </ReadMore>
                        </LessonCard>

                        {/* useEffect hook */}
                        <span className="hidden" id="use_effect"></span>
                        <LessonCard snippet={`git switch use_effect`} lessonName="3. useEffect hook">
                            <ReadMore><div>
                                <h5>What is useEffect() hook?</h5>
                                <p>
                                    useEffect() is a React Hook that lets you perform side effects in functional components.
                                </p>
                                <p>Side effects include things like:</p>
                                <ul>
                                    <li>Fetching data from an API</li>
                                    <li>Updating the DOM manually</li>
                                    <li>Setting up subscriptions or timers</li>
                                </ul>
                            </div>
                            </ReadMore>
                        </LessonCard>

                        {/* useReducer hook */}
                        <span className="hidden" id="use_reducer"></span>
                        <LessonCard snippet={`git switch use_reducer`} lessonName="4. useReducer hook">
                            <ReadMore><div>
                                <h5>What is useReducer() hook and why do we use it?</h5>
                                <p>
                                    useReducer() hook is a state management hook in React that’s used as an alternative to useState()—especially when your state logic becomes complex.
                                    It lets you manage state using a reducer function, similar to how state is handled in Redux.
                                </p>
                                <p>We use useReducer() hook for:</p>
                                <ul>
                                    <li>Reducer function – defines how state changes
                                    </li>
                                    <li>
                                        Initial state
                                    </li>
                                </ul>
                            </div>
                            </ReadMore>
                        </LessonCard>

                        {/* useRef hook */}
                        <span className="hidden" id="use_ref"></span>
                        <LessonCard snippet={`git switch use_ref`} lessonName="5. useRef hook">
                            <ReadMore>
                                <div>
                                    <h5>What is useRef() hook and why do we use it?</h5>
                                    <p>
                                        useRef() is a hook in React that lets you create a mutable reference object that persists across renders without causing re-renders when it changes.
                                    </p>
                                    <p>We use useRef() hook for:</p>
                                    <ul>
                                        <li>Accessing DOM elements directly
                                            <p className="mb-0 mt-1">Useful for:</p>
                                            <ul>
                                                <li>Focusing inputs</li>
                                                <li>Scrolling</li>
                                                <li>Measuring elements</li>
                                            </ul>
                                        </li>
                                        <li>Storing mutable values without re-rendering (Unlike state (useState), updating a ref does NOT re-render the component.)
                                            <p className="mb-0 mt-1">Useful for:</p>
                                            <ul>
                                                <li>Counters not shown in UI</li>
                                                <li>Storing previous values</li>
                                                <li>Performance-sensitive data</li>
                                            </ul>
                                        </li>
                                    </ul>
                                </div>
                            </ReadMore>
                        </LessonCard>

                        {/* Containment */}
                        <span className="hidden" id="containment"></span>
                        <LessonCard snippet={`git switch containment`} lessonName="6. Containment">
                            <ReadMore>
                                <div>
                                    <h5>What is Containment and why do we use it?</h5>
                                    <p>
                                        Containment is a better way to reduce code duplication, like using inhertence in Programming.
                                        Containment means creating reusable components that hold common code. You can then change how each
                                        component behaves by passing different props, instead of repeating the same code again and again.
                                    </p>
                                    <hr></hr>
                                </div>
                                <div>
                                    <h5>How does Containment actually work?</h5>
                                    <p>
                                        <span className="fw-bold mx-1">Containment</span>
                                        creates a React element holds the common code and lets you add or override props and children without changing the original element.
                                    </p>
                                    <p>
                                        <span className="fw-bold">To better understand</span> how it works, We will use an example of creating reusable button
                                        components inside a modal. This example shows how we can reuse the same Button component and customize it by passing different props, such as the background style.
                                    </p>
                                </div>
                            </ReadMore>
                        </LessonCard>

                        {/* Props order */}
                        <span className="hidden" id="props_order"></span>
                        <LessonCard snippet={`git switch props_order`} lessonName="7. Props order">
                            <ReadMore>
                                <div>
                                    <h5>Why it is so important to order the props in React?</h5>
                                    <p>
                                        <ol>
                                            <li>
                                                <b>Explicit vs. Spread Props</b>
                                                <p>
                                                    When you write something like:
                                                </p>
                                                <p className="code">{"<Button "} <span className="text-warning">type='primary'</span> <span className="text-info">{"{...props}"}</span> {"/>"}</p>
                                                <p>
                                                    <ul>
                                                        <li>type="primary" is defined first.</li>
                                                        <li>If props contains type="secondary", it overwrites "primary".</li>
                                                    </ul>
                                                </p>
                                                <p>
                                                    If you swap the order:
                                                </p>
                                                <p className="code">{"<Button "} <span className="text-info">{"{...props}"}</span> <span className="text-warning">type='primary'</span> {"/>"}</p>
                                                <p>
                                                    <ul>
                                                        <li>Now "primary" will always win, even if props has a type.</li>
                                                    </ul>
                                                </p>
                                                <p className="alert alert-info"><b>Takeaway:</b> The last value for a prop wins in JSX.</p>
                                            </li>
                                            <li>
                                                <b>Avoiding accidental overrides</b>
                                                <p>
                                                    Imagine a reusable component:
                                                </p>
                                                <p className="code">
                                                    <p className="mb-0">{"const Button = ({ type, ...props }) => ("}</p>
                                                    <p className="mb-0 ps-3">
                                                        <p className="mb-0">{"<button className={`Button $"}{"{type}"}{"`} {...props}>"}{"</button>"}</p>
                                                    </p>
                                                    <p className="mb-0">);</p>
                                                </p>
                                                <p>If a parent passes:</p>
                                                <p className="code">{"<Button type='secondary' onClick={handleClick} />"}</p>
                                                <p>
                                                    <ul>
                                                        <li>If ...props is before type, the parent’s type could overwrite your default styling.</li>
                                                        <li>This could break the UI if you rely on a specific type for styles.</li>
                                                    </ul>
                                                </p>
                                            </li>
                                            <li>
                                                <b>Event Handlers and Function Props</b>
                                                <p>
                                                    Order is critical for event handlers:
                                                </p>
                                                <p className="code">{"<button onClick={() => console.log('Default')} {...props}>Click</button>"}</p>
                                                <p>If a parent passes:</p>
                                                <p className="code">{"<Button type='secondary' onClick={handleClick} />"}</p>
                                                <p>
                                                    <ul>
                                                        <li>If props contains its own onClick, it overrides the default handler.</li>
                                                        <li>If you want a default handler to run even when a parent passes onClick, it must come after the spread, or you need to merge them manually.</li>
                                                    </ul>
                                                </p>
                                            </li>
                                        </ol>
                                    </p>
                                </div>
                            </ReadMore>
                        </LessonCard>

                        {/* cloneElement */}
                        <span className="hidden" id="clone_element"></span>
                        <LessonCard snippet={`git switch clone_element`} lessonName="8. cloneElement">
                            <ReadMore>
                                <div>
                                    <h5>What is React.cloneElement() method and why do we use it?</h5>
                                    <p>
                                        React.cloneElement() is a method that lets you clone a React element and modify its props or children without changing the original element.
                                    </p>
                                    <p>We use React.cloneElement() when we want to:</p>
                                    <ul>
                                        <li>Pass additional props to a child component</li>
                                        <li>Modify existing props</li>
                                        <li>Enhance or control children dynamically</li>
                                    </ul>
                                </div>
                            </ReadMore>
                        </LessonCard>

                        {/* Context */}
                        <span className="hidden" id="context"></span>
                        <LessonCard snippet={`git switch context`} lessonName="9. Context">
                            <ReadMore>
                                <div>
                                    <h5>What is context and why do we use it?</h5>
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
                                </div>
                            </ReadMore>
                        </LessonCard>

                        {/* HOC */}
                        <span className="hidden" id="hoc"></span>
                        <LessonCard snippet={`git switch high_order_component(HOC)`} lessonName="10. High-order component (HOC)">
                            <ReadMore>
                                <div>
                                    <h5>What is HOC and why do we use it?</h5>
                                    <p>HOC stands for Higher-Order Component, a pattern commonly used in React (a JavaScript library for building user interfaces).</p>
                                    <p>A Higher-Order Component (HOC) is a function that:
                                        <ol>
                                            <li>Takes a component as input</li>
                                            <li>Returns a new enhanced component</li>
                                        </ol>
                                    </p>
                                    <p>We use HOC to:</p>
                                    <ul>
                                        <li><b>Code Reusability</b> Instead of repeating logic across multiple components (e.g., authentication, logging), you can reuse it via an HOC.</li>
                                        <li><b>Separation of Concerns </b>
                                            <span>Keeps your core component focused on UI, while the HOC handles behavior like:</span>
                                            <ul>
                                                <li>Data fetching</li>
                                                <li>Authorization</li>
                                                <li>State management</li>
                                            </ul>
                                        </li>
                                        <li><b>Cross-Cutting Concerns </b>
                                            <span>Useful for applying the same logic across many components:</span>
                                            <ul>
                                                <li>Tracking user activity</li>
                                                <li>Injecting props</li>
                                                <li>Handling permissions</li>
                                            </ul>
                                        </li>
                                        <li><b>Cleaner Code</b> Avoids duplicating logic and keeps components simpler and more maintainable.</li>
                                    </ul>
                                </div>
                            </ReadMore>
                        </LessonCard>

                        {/* Routing */}
                        <span className="hidden" id="routing"></span>
                        <LessonCard snippet={`git switch routing`} lessonName="11. Routing">
                            <ReadMore>
                                <div>
                                    <h5>How does routing actually work?</h5>
                                    <p>In this branch, we have three basic routes:
                                        <a className="link-danger mx-1 fw-semibold text-decoration-none" href="/about-us">/about-us</a>
                                        <a className="link-danger mx-1 fw-semibold text-decoration-none" href="/home">/home</a>
                                        <a className="link-danger mx-1 fw-semibold text-decoration-none" href="/info">/info</a>.
                                        Each route is responsible for directing the user to a specific page. For example, if we want to visit the
                                        home page, all we have to do is click the Home link in the navigation bar.
                                    </p>
                                </div>
                            </ReadMore>
                        </LessonCard>

                    </div>
                </div>
            </div>
        </div >
    );
}
export default Documentaion;