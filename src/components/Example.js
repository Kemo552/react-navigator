import MealsProvider from "../context/MealsContext.js";
import { MealsList } from "./MealsList.js";
import { MealsCounter } from "./MealsCounter.js";

export default function Example() {

    return (
        <div className="container py-5">
            <h3 className="pb-3">This example shows how Context works in React.js</h3>
            <p>We use context here to share <span className="fw-bold">{"{meals}"}</span> between<span className="fw-bold text-success px-1">{"<MealsList />"}</span>
                and<span className="fw-bold text-success px-1">{"<MealsCounter />"}</span></p>
            <div className="d-flex flex-column gap-3">
                <MealsProvider>
                    <div className="row">
                        <div className="col-7">
                            <div className="row">
                                <div className="col-7"><MealsList /></div>
                                <div className="col-5 align-content-center">
                                    -------><span className="alert alert-info">comes from <b>Meals List</b></span>
                                </div>
                            </div>
                            <div className="row mt-2">
                                <div className="col-7"><MealsCounter /></div>
                                <div className="col-5 pt-3">
                                    -><span className="alert alert-info"> comes from <b>Meals Counter</b></span>
                                </div>
                            </div>
                        </div>
                        <div className="col-5 align-content-center">
                            --><span className="alert alert-info">and both get data from <b>{"{meals}"}</b> inside <b>Meals Provider</b></span>
                        </div>
                    </div>
                </MealsProvider>
            </div>
        </div>
    );
}