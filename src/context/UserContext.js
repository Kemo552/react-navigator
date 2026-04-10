const { createContext, useState, useContext } = require("react");

const UserContext = createContext();

export const UserProvider = ({ children }) => {
    const [user] = useState({
        name: "John Doe",
        email: "john@example.com",
        password: "123",
    });

    return (
        <UserContext.Provider value={{ user }}>
            {children}
        </UserContext.Provider>
    );
}
export const useUserContext = () => useContext(UserContext);