import { StoreProvider } from './context/StoreContext';
import Header from './components/Header';
import Filters from './components/Filters';
import ProductGrid from './components/ProductGrid';
import CartDrawer from './components/CartDrawer';
import './App.css';

function App() {
  return (
    <StoreProvider>
      <div className="App">
        <Header />
        <main className="App-main">
          <Filters />
          <ProductGrid />
        </main>
        <CartDrawer />
      </div>
    </StoreProvider>
  );
}

export default App;
