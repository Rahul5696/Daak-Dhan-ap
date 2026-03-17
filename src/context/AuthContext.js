import React, { createContext, useState, useEffect } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [admin, setAdmin] = useState(null);
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    useEffect(() => {
        const storedAdmin = localStorage.getItem("admin");

        if (storedAdmin) {
            setAdmin(JSON.parse(storedAdmin));
            setIsAuthenticated(true);
        }
    }, []);

    const login = (adminData) => {
        localStorage.setItem("admin", JSON.stringify(adminData));
        setAdmin(adminData);
        setIsAuthenticated(true);
    };

    const logout = () => {
        localStorage.removeItem("admin");
        setAdmin(null);
        setIsAuthenticated(false);
    };

    return (
        <AuthContext.Provider
            value={{
                admin,
                isAuthenticated,
                login,
                logout,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};