import { createContext, useContext, useState } from "react";

export const AuthContext = createContext(null);

export default function AuthProvider({ children }) {
    const [user, setUser] = useState(() => {
        const email = localStorage.getItem("currentUserEmail");
        return email ? { email } : null;
    });

    function getUsers() {
        return JSON.parse(localStorage.getItem("users") || "[]");
    }

    function signup(email, password) {
        const users = getUsers();

        if (users.find((u) => u.email === email)) {
            return { success: false, message: "Account already created, abeg login" };
        }

        users.push({ email, password });
        localStorage.setItem("users", JSON.stringify(users));
        localStorage.setItem("currentUserEmail", email);
        setUser({ email });
        return { success: true, message: "Account created" };
    }

    function login(email, password) {
        if (user?.email === email) {
            return { success: false, message: "Account already created and you don already log in" };
        }

        const found = getUsers().find((u) => u.email === email);

        if (!found) {
            return { success: false, message: "Email is wrong, no account with this email" };
        }

        if (found.password !== password) {
            return { success: false, message: "Password is wrong" };
        }

        localStorage.setItem("currentUserEmail", email);
        setUser({ email });
        return { success: true, message: "Logged In" };
    }

    function logout() {
        localStorage.removeItem("currentUserEmail");
        setUser(null);
    }

    return (
        <AuthContext.Provider value={{ user, signup, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}


export function useAuth() {
    const context = useContext(AuthContext);
    return context;
}