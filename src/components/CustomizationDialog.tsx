import { useState } from "react";
import { useNavigate, useOutletContext } from "react-router-dom";
import { useDispatch } from "react-redux";
import { Button } from "./ui/button";

export default function CustomizationDialog() {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    type ProductDetailsContextType = {
        product: any;
    }

    const { product } = useOutletContext<ProductDetailsContextType>();

    const [color, setColor] = useState("");
    const [size, setSize] = useState("");
    const [quantity, setQuantity] = useState(1);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const customizedItem = {
            id: product.id,
            name: product.title,
            price: product.price,
            category: product.category,
            quantity,
        };
        dispatch({ type: "cart/cartIncrement", payload: customizedItem });
        navigate("/shop/cart");
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" onClick={() => navigate(-1)}>
            <div className="bg-white p-6 rounded-lg max-w-md w-full mx-4" onClick={(e) => e.stopPropagation()}>
                <h2 className="text-xl font-bold mb-4">Customize {product.title}</h2>

                <form onSubmit={handleSubmit} className="space-y-3">
                    <div>
                        <label className="block mb-1">Color</label>
                        <input
                            type="text"
                            value={color}
                            onChange={(e) => setColor(e.target.value)}
                            className="w-full px-3 py-2 border rounded"
                            required
                        />
                    </div>

                    <div>
                        <label className="block mb-1">Size</label>
                        <select
                            value={size}
                            onChange={(e) => setSize(e.target.value)}
                            className="w-full px-3 py-2 border rounded"
                            required
                        >
                            <option value="">Select size</option>
                            <option value="S">Small</option>
                            <option value="M">Medium</option>
                            <option value="L">Large</option>
                            <option value="XL">XL</option>
                        </select>
                    </div>

                    <div>
                        <label className="block mb-1">Quantity</label>
                        <input
                            type="number"
                            value={quantity}
                            onChange={(e) => setQuantity(Number(e.target.value))}
                            min="1"
                            className="w-full px-3 py-2 border rounded"
                        />
                    </div>

                    <div className="flex gap-2 mt-4">
                        <Button type="button" variant="outline" className="flex-1" onClick={() => navigate(-1)}>
                            Cancel
                        </Button>
                        <Button type="submit" className="flex-1">
                            Add to Cart
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
}
