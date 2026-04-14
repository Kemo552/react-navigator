import CodeBlock from "./CodeBlock";

const LessonCard = ({ snippet, lessonName, themeDark = true, children }) => {
    return (
        <div className="row px-3 py-4 my-5 bg-white rounded shadow" id="lift_state_up">
            <div className="d-flex justify-content-between align-items-center">
                <h2 className="text-primary mb-4">{lessonName}</h2>
                <CodeBlock code={snippet} dark={themeDark} />
            </div>
            <hr className="mt-3"></hr>
            <div>
                {children}
            </div>
        </div>
    );
}

export default LessonCard;