import { useState } from "react";
import NavBarSec from './NavBarSec';
import MainCore from './MainCore';
import Footer from "./FooterComp";
import Cart from "./CartSection";
import ProductDetails from "./ProdDetail"
import { Routes, Route } from "react-router-dom";

function App() {
  const [cartCount, setCartCount] = useState(0);
  const [showCart, setShowCart] = useState(false);

  const handleSearch = (query) => {
    console.log('Search here:', query);
  };

  const handleCartClick = () => {
    setShowCart((prev) => !prev);
  };

  const handleAccountClick = () => {
    console.log('Open your profile');
  };

  return (
    <div className="App">
      <NavBarSec
        cartCount={cartCount}
        onSearch={handleSearch}
        onCartClick={handleCartClick}
        onAccountClick={handleAccountClick}
      />

      <main>
        <Routes>
          <Route
            path="/"
            element={
              <>
                <MainCore onAddToCart={(product) => console.log('Added:', product)} />
                {showCart && <Cart />}
              </>
            }
          />
          <Route path="/product-details/:id" element={<ProductDetails />} />
        </Routes>
        <Footer />
      </main>
    </div>
  );
}

export default App;