import ProductCard from '../components/ProductCard';
import { Button } from '../components/ui/button';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';

const CartPage = () => {

  const cartItems = useSelector((state: any) => state.cart);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const totalItems = cartItems.reduce((sum, item) => sum + (item.quantity || 0), 0);
  const totalPrice = cartItems.reduce((sum, item) => sum + (item.price || 0) * (item.quantity || 0), 0);

  if (cartItems.length === 0) {
    return <p>Your cart is empty.</p>;
  }

  if (cartItems.length === 0) {
    return <p>Your cart is empty.</p>;
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Your Cart</h1>
        <div className="flex items-center gap-2">
          <span className="text-sm">Items: {totalItems}</span>
          <span className="text-sm">Total: ${totalPrice.toFixed(2)}</span>
          <Button variant="outline" onClick={() => dispatch({ type: 'cart/clearCart' })}>Clear Cart</Button>
          {cartItems.length > 0 && <Button onClick={() => navigate('/shop/checkout')}>Checkout</Button>}
        </div>
      </div>

      <div className="flex flex-wrap gap-4">
        {cartItems.map((item) => (
          <ProductCard
            key={item.id}
            id={item.id}
            name={item.name}
            price={item.price}
            category={item.category}
            quantity={item.quantity}
            crud={true}
          />
        ))}
      </div>
    </div>
  );
};
export default CartPage;