import { useStore } from '../context/StoreContext';
import './ProductCard.css';

function ProductCard({ product }) {
  const { dispatch } = useStore();

  return (
    <div className="product-card">
      <img className="product-card-image" src={product.image} alt={product.name} />
      <div className="product-card-body">
        <p className="product-card-category">{product.category}</p>
        <h3 className="product-card-name">{product.name}</h3>
        <p className="product-card-price">${product.price.toFixed(2)}</p>
        <button
          className="product-card-button"
          disabled={!product.inStock}
          onClick={() => dispatch({ type: 'ADD_TO_CART', payload: product })}
        >
          {product.inStock ? 'Add to Cart' : 'Out of Stock'}
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
