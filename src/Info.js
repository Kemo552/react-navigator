import CodeBlock from "./components/CodeBlock";

function Info() {
    return (
        <div className="p-5">
            <div className="justify-content-between navbar">
                <h2>About this branch: <span className="text-primary">/master</span></h2>
                <CodeBlock code="git checkout master" braces="cmd" />
            </div>
            <hr></hr>
            <div className="container mt-5">
                <h3>This is the <span className="text-bg-success fw-bold px-1 fst-italic">basic</span> branch in React.js</h3>
                <ul className="list-unstyled mt-4">
                    <li>
                        <h5>For more infomration about this App, please visit our
                            <a className="link ms-2" href="/documentation"><span className="badge bg-secondary rounded-5 me-2 small">0</span>documentation</a>
                        </h5>
                    </li>
                </ul>
            </div>
        </div>
    );
}
export default Info;