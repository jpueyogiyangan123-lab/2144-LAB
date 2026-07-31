import { useStore } from '../context/StoreContext';
import ProductCard from './ProductCard';
import { Product, State } from '../types';
import './ProductGrid.css';

function getVisibleProducts(state: State): Product[] {
  const { products, filters } = state;
  const { searchQuery, category, maxPrice, sortBy } = filters;

  let visible = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesCategory = category === 'all' || product.category === category;
    const matchesPrice = product.price <= maxPrice;
    return matchesSearch && matchesCategory && matchesPrice;
  });

  if (sortBy === 'price-asc') {
    visible = [...visible].sort((a, b) => a.price - b.price);
  } else if (sortBy === 'price-desc') {
    visible = [...visible].sort((a, b) => b.price - a.price);
  } else if (sortBy === 'title') {
    visible = [...visible].sort((a, b) => a.name.localeCompare(b.name));
  }

  return visible;
}

function ProductGrid() {
  const { state } = useStore();
  const visibleProducts = getVisibleProducts(state);

  if (visibleProducts.length === 0) {
    return <p className="product-grid-empty">No products match your filters.</p>;
  }

  return (
    <div className="product-grid">
      {visibleProducts.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

export default ProductGrid;
