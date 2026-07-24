import { createContext, useContext, useState, useEffect, useCallback } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user,  setUser]  = useState(() => {
        try { return JSON.parse(localStorage.getItem("user")) || null; }
        catch { return null; }
    });
    const [token, setToken] = useState(() => localStorage.getItem("token") || null);

    // keep localStorage in sync whenever state changes
    useEffect(() => {
        if (token) localStorage.setItem("token",  token);
        else       localStorage.removeItem("token");
    }, [token]);

    useEffect(() => {
        if (user)  localStorage.setItem("user",  JSON.stringify(user));
        else       localStorage.removeItem("user");
    }, [user]);

    const login = useCallback((userData, accessToken) => {
        setUser(userData);
        setToken(accessToken);
    }, []);

    const logout = useCallback(() => {
        setUser(null);
        setToken(null);
        localStorage.removeItem("recentProducts");
    }, []);

    const isAdmin = user?.role === "admin";

    return (
        <AuthContext.Provider value={{ user, token, login, logout, isAdmin }}>
            {children}
        </AuthContext.Provider>
    );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
    return ctx;
}
