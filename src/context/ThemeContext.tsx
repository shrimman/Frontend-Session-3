import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

type ThemeContextValue = {
    darkMode: boolean;
    toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
    const [darkMode, setDarkMode] = useState<boolean>(localStorage.getItem("theme:darkMode") === "true");
    const toggleTheme = () => setDarkMode((mode) => !mode);

    useEffect(() => {
        localStorage.setItem("theme:darkMode", String(darkMode));
    }, [darkMode]);
    return (
        <ThemeContext.Provider value={{ darkMode, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme() {
    return useContext(ThemeContext);
}