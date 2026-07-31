import { useStore } from '../context/StoreContext';
import './Header.css';

function Header() {
  const { state, dispatch } = useStore();
  const itemCount = state.cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <header className="header">
      <h1 className="header-title">GearHub</h1>
      <button
        className="header-cart-button"
        onClick={() => dispatch({ type: 'TOGGLE_CART' })}
      >
        Cart
        <span className="header-cart-badge">{itemCount}</span>
      </button>
    </header>
  );
}

export default Header;
