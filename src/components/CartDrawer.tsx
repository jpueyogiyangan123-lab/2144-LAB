import { useStore } from '../context/StoreContext';
import CartLineItem from './CartLineItem';
import './CartDrawer.css';

function CartDrawer() {
  const { state, dispatch } = useStore();
  const { cart, isCartOpen } = state;

  const subtotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);

  function handleCheckout() {
    alert(`Order placed! Total: $${subtotal.toFixed(2)}`);
    dispatch({ type: 'CLEAR_CART' });
    dispatch({ type: 'TOGGLE_CART', payload: false });
  }

  return (
    <>
      {isCartOpen && (
        <div
          className="cart-drawer-overlay"
          onClick={() => dispatch({ type: 'TOGGLE_CART' })}
        />
      )}

      <aside className={`cart-drawer ${isCartOpen ? 'cart-drawer-open' : ''}`}>
        <div className="cart-drawer-header">
          <h2>Your Cart</h2>
          <button onClick={() => dispatch({ type: 'TOGGLE_CART' })}>Close</button>
        </div>

        {cart.length === 0 ? (
          <p className="cart-drawer-empty">Your cart is empty.</p>
        ) : (
          <div className="cart-drawer-items">
            {cart.map((item) => (
              <CartLineItem key={item.id} item={item} />
            ))}
          </div>
        )}

        <div className="cart-drawer-footer">
          <p className="cart-drawer-total">Total: ${subtotal.toFixed(2)}</p>
          <button
            className="cart-drawer-checkout"
            disabled={cart.length === 0}
            onClick={handleCheckout}
          >
            Checkout
          </button>
        </div>
      </aside>
    </>
  );
}

export default CartDrawer;
