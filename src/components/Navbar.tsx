import { Button } from "./ui/button";
import { useTheme } from "../context/ThemeContext";
import { NavLink } from "react-router-dom";
import { useSelector } from "react-redux";

function Navbar() {
    const { darkMode, toggleTheme } = useTheme();
    const cartItems = useSelector((state: any) => state.cart);

    const totalQuantity = cartItems.reduce((total: number, item: any) => total + (item.quantity || 0), 0);

    const navClasses = `${darkMode ? "bg-slate-900 text-white border-slate-800" : "bg-white text-gray-900 border-gray-200"} border-b`;
    const activeClass = darkMode ? "text-blue-400 border-b-2 border-blue-400" : "text-blue-600 border-b-2 border-blue-600";

    const getLinkClass = ({ isActive }: { isActive: boolean }) =>
        `text-sm px-3 py-2 rounded-md transition-colors ${isActive ? activeClass : ""}`;

    const getCartLinkClass = ({ isActive }: { isActive: boolean }) =>
        `relative text-sm px-3 py-2 rounded-md transition-colors flex items-center gap-2 ${isActive ? activeClass : ""}`;

    return (
        <nav className={navClasses}>
            <div className="flex items-center justify-between gap-4 px-4 py-3">
                <NavLink to="/" className="text-lg font-semibold">Swift Shop Vendor Dashboard</NavLink>

                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                        <NavLink to="/shop/products" className={getLinkClass}>
                            Products
                        </NavLink>

                        <NavLink to="/shop/cart" className={getCartLinkClass}>
                            Cart
                            {totalQuantity > 0 && (
                                <span className={`ml-1 px-2 py-1 rounded-full text-xs font-bold ${darkMode ? "bg-red-600" : "bg-red-500"
                                    }`}>
                                    {totalQuantity}
                                </span>
                            )}
                        </NavLink>

                        <NavLink to="/about" className={getLinkClass}>
                            About
                        </NavLink>
                    </div>

                    <Button variant="outline" onClick={toggleTheme} className="ml-2">
                        {darkMode ? " Light" : " Dark"}
                    </Button>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;