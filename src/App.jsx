import { useState } from 'react';

import './App.css';
import Navbar from './assets/components/Navbar';
import Hero from './assets/components/Hero';
import Stats from './assets/components/Stats';
import SectionTitle from './assets/components/SectionTitle';
import WoarkProcess from './assets/components/WoarkProcess';
import Pricing from './assets/components/Pricing';
import ToggleButtons from './assets/components/ToggleButtons';
import Products from './assets/components/Products';
import Cart from './assets/components/Cart';

function App() {
  
  const [view, setView] = useState("products"); // default products
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const removeFromCart = (index) => {
    const newCart = cart.filter((_, i) => i !== index);
    setCart(newCart);
  };

  const clearCart = () => {
    setCart([]);
  };

  return (
    <>
      <Navbar cartCount={cart.length} />
      
    <Hero></Hero>
    <Stats></Stats>
    <SectionTitle></SectionTitle>
      <ToggleButtons view={view} setView={setView} />
      {view === "products" ? (
        <Products addToCart={addToCart} />
      ) : (
        <Cart
          cart={cart}
          removeFromCart={removeFromCart}
          clearCart={clearCart}
        />
      )}
    <WoarkProcess></WoarkProcess>
    <Pricing></Pricing>
    </>
  );
}

export default App;
