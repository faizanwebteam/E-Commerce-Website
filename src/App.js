import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './Pages/Home';
import ProductDetails from './Pages/ProductDetails';
import Cart from './Pages/Cart';
import Footer from './Components/Footer';
import Header from './Components/Header';

function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart((prev) => [...prev, product]);
  };

  return (
    <>
    <Header/>

    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/Product/:id" element={<ProductDetails addToCart={addToCart} />}/>
      <Route path="/Cart" element={<Cart cart={cart} />} />
    </Routes>
    
    <Footer />

    </>
    
  );
}

export default App;
