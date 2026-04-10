const { createContext, useState, useContext } = require("react");

const MealsContext = createContext();
const list_of_meals = ["Pizza margherita", "Burger King", "Lasagna with cottage cheese"];

const MealsProvider = ({ children }) => {
    const [meals] = useState(list_of_meals);

    return (
        <MealsContext.Provider value={{ meals }}>
            {children}
        </MealsContext.Provider>
    );
}
export const useMealsContext = () => useContext(MealsContext);
export default MealsProvider;