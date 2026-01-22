import { useTheme } from "../context/ThemeContext";
import { Button } from "./ui/button";
import { toast, ToastContainer } from "react-toastify";
import { useDispatch } from 'react-redux';
import { useNavigate } from "react-router-dom";

export default function ProductCard({ id, name, price, category, quantity, Cartbool, crud, image, customize }: { id: number; name: string; price: number; category?: string; quantity?: number; Cartbool?: boolean, crud?: boolean, image?: string, customize?: boolean }) {

    const dispatch = useDispatch();
    const navigate = useNavigate();
    const theme = useTheme();
    const darkMode = theme?.darkMode ?? false;

    const cardClasses = `w-80 rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow border ${darkMode ? "bg-slate-900 text-white border-slate-700" : "bg-white text-black border-black"}`;
    const subtleText = darkMode ? "text-gray-300" : "text-gray-600";
    const priceText = darkMode ? "text-green-400" : "text-green-600";

    const AddingToCartButton = () => {
        const item = { id, name, price, category };
        dispatch({ type: 'cart/cartIncrement', payload: item });
        toast.success(`${name} added to cart!`);
    }

    const RemovingFromCartButton = () => {
        dispatch({ type: 'cart/cartRemoveItemById', payload: { id } });
        toast.info(`${name} removed from cart.`);
    }

    const ToMoreInfo = () => {
        navigate(`/shop/product/${id}`);
    }

    const ToCustomize = () => {
        navigate(`/shop/product/${id}/customize`);
    }

    return (
        <>

            <div className={cardClasses}>
                <ToastContainer />
                <div className="p-4">
                    {image && <img src={image} alt={name} className="w-full h-48 object-cover mb-4 rounded" />}
                    <h3 className="text-lg font-semibold mb-2">{name}</h3>
                    <p className={`${priceText} font-bold mb-2`}>${price}</p>
                    <p className={`${subtleText} mb-1`}>Category: {category}</p>
                    {quantity !== undefined && <p className={`${subtleText} mb-3`}>Quantity: {quantity}</p>}
                </div>
                <div className="p-4">
                    {quantity === 0 ? <p className="text-red-500 mb-1">Out of Stock</p> : (quantity !== undefined && quantity < 5) ? <p className="text-red-400 mb-1">Low Stock</p> : null}
                    {price > 500 ? <p className={darkMode ? "text-yellow-300" : "text-yellow-500"}>Premium Product</p> : null}
                </div>
                {Cartbool ?
                    <div>
                        <Button className="m-4" onClick={AddingToCartButton} > Add to Cart</Button>
                        <Button variant={'secondary'} className="m-4 p-4 " onClick={ToMoreInfo} >More Info</Button>
                    </div>
                    : null
                }
                {
                    crud ?
                        <div className="p-4 flex justify-between">
                            <Button variant="destructive" className="w-24" onClick={RemovingFromCartButton} >Remove</Button>
                            <div className="flex items-center">
                                <Button variant="outline" className="w-8 h-8 flex items-center justify-center" onClick=
                                    {() =>
                                        dispatch({ type: 'cart/cartDecrement', payload: { name } })
                                    }>-</Button>
                                <span className="mx-2">{quantity}</span>
                                <Button variant="outline" className="w-8 h-8 flex items-center justify-center" onClick=
                                    {() =>
                                        dispatch({ type: 'cart/cartIncrement', payload: { name } })
                                    }>+</Button>
                            </div>

                        </div>
                        : null
                }

                {
                    customize ?
                        <div className="p-4">
                            <Button variant={'outline'} className="w-full" onClick={ToCustomize}>Customize Product</Button>
                        </div>
                        : null
                }

            </div>
        </>
    );
}
