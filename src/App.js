import { StoreProvider } from './context/StoreContext';
import Filters from './components/Filters';
import ProductGrid from './components/ProductGrid';
import './App.css';

function App() {
  return (
    <StoreProvider>
      <div className="App">
        <main className="App-main">
          <Filters />
          <ProductGrid />
        </main>
      </div>
    </StoreProvider>
  );
}

export default App;
