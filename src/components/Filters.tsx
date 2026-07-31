import { useStore } from '../context/StoreContext';
import { SortBy } from '../types';
import './Filters.css';

function Filters() {
  const { state, dispatch } = useStore();
  const { products, filters } = state;

  const categories = ['all', ...new Set(products.map((p) => p.category))];
  const highestPrice = Math.max(...products.map((p) => p.price));

  return (
    <div className="filters">
      <input
        className="filters-search"
        type="text"
        placeholder="Search products..."
        value={filters.searchQuery}
        onChange={(e) =>
          dispatch({ type: 'SET_SEARCH_QUERY', payload: e.target.value })
        }
      />

      <select
        value={filters.category}
        onChange={(e) =>
          dispatch({ type: 'SET_CATEGORY', payload: e.target.value })
        }
      >
        {categories.map((category) => (
          <option key={category} value={category}>
            {category === 'all' ? 'All Categories' : category}
          </option>
        ))}
      </select>

      <label className="filters-price">
        Max price: ${filters.maxPrice.toFixed(2)}
        <input
          type="range"
          min="0"
          max={highestPrice}
          step="1"
          value={filters.maxPrice}
          onChange={(e) =>
            dispatch({ type: 'SET_MAX_PRICE', payload: Number(e.target.value) })
          }
        />
      </label>

      <select
        value={filters.sortBy}
        onChange={(e) =>
          dispatch({ type: 'SET_SORT', payload: e.target.value as SortBy })
        }
      >
        <option value="default">Sort: Default</option>
        <option value="price-asc">Price: Low to High</option>
        <option value="price-desc">Price: High to Low</option>
        <option value="title">Title: A to Z</option>
      </select>
    </div>
  );
}

export default Filters;
