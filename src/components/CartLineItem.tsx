import { useStore } from '../context/StoreContext';
import { CartItem } from '../types';

interface CartLineItemProps {
  item: CartItem;
}

function CartLineItem({ item }: CartLineItemProps) {
  const { dispatch } = useStore();

  return (
    <div className="cart-line-item">
      <img className="cart-line-item-image" src={item.image} alt={item.name} />

      <div className="cart-line-item-details">
        <p className="cart-line-item-name">{item.name}</p>
        <p className="cart-line-item-price">${item.price.toFixed(2)}</p>

        <div className="cart-line-item-qty">
          <button
            onClick={() =>
              dispatch({
                type: 'UPDATE_QUANTITY',
                payload: { id: item.id, quantity: item.quantity - 1 },
              })
            }
          >
            -
          </button>
          <span>{item.quantity}</span>
          <button
            onClick={() =>
              dispatch({
                type: 'UPDATE_QUANTITY',
                payload: { id: item.id, quantity: item.quantity + 1 },
              })
            }
          >
            +
          </button>
        </div>
      </div>

      <div className="cart-line-item-side">
        <p className="cart-line-item-subtotal">
          ${(item.price * item.quantity).toFixed(2)}
        </p>
        <button
          className="cart-line-item-remove"
          onClick={() => dispatch({ type: 'REMOVE_FROM_CART', payload: item.id })}
        >
          Remove
        </button>
      </div>
    </div>
  );
}

export default CartLineItem;
