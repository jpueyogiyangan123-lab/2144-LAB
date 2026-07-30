import { StoreProvider } from './context/StoreContext';
import ProductGrid from './components/ProductGrid';
import './App.css';

function App() {
  return (
    <StoreProvider>
      <div className="App">
        <main className="App-main">
          <ProductGrid />
        </main>
      </div>
    </StoreProvider>
  );
}

export default App;
