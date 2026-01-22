import { Button } from "./ui/button";
import { useTheme } from "../context/ThemeContext";

import { NavLink } from "react-router-dom";
import { useState } from "react";
function Navbar() {
    const { darkMode, toggleTheme } = useTheme();
    const { isActivate, setIsActivate } = useState(false);

    const navClasses = `${darkMode ? "bg-slate-900 text-white border-slate-800" : "bg-white text-gray-900 border-gray-200"} border-b`;

    return (
        <nav className={navClasses}>
            <div className="flex items-center justify-between gap-4 px-4 py-3">
                <NavLink to="/" className="text-lg font-semibold">Swift Shop Vendor Dashboard</NavLink>

                <div className="flex items-center gap-2">
                    <Button variant="ghost" onClick={toggleTheme}>
                        {darkMode ? "Light Mode" : "Dark Mode"}
                    </Button>
                    <NavLink to="/shop/cart">Cart</NavLink>
                    <NavLink to="/shop/products" className={`${darkMode ? "text-gray-200" : "text-gray-800"} text-sm px-3 py-2 rounded-md`}>Product</NavLink>
                    <NavLink to="/about" className="text-sm px-3 py-2 rounded-md bg-gray-200 text-white hover:bg-blue-700">About</NavLink>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;