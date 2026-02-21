import React, { useState } from 'react';
import { foodItems } from './FoodData';
import Navbar from './Navbar';
import CategoryBar from './CategoryBar';
import FoodCard from './FoodCard';

function App() {
  const [cart, setCart] = useState([]);
  const [activeCat, setActiveCat] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  const addToCart = (product) => {
    setCart([...cart, product]);
    
  };

  // Filter Logic
  const filteredItems = foodItems.filter(item => {
    const matchesCat = activeCat === "All" || item.category === activeCat;
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', backgroundColor: '#fdfdfd', minHeight: '100vh' }}>
      <Navbar cartCount={cart.length} searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      
      <header style={{ textAlign: 'center', padding: '40px 0', background: '#fab1a0', color: 'white' }}>
        <h1>Hungry? Order Now!</h1>
        <p>Fastest delivery in your city</p>
      </header>

      <CategoryBar activeCat={activeCat} setActiveCat={setActiveCat} />

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '30px', justifyContent: 'center', padding: '20px' }}>
        {filteredItems.length > 0 ? (
          filteredItems.map(item => (
            <FoodCard key={item.id} item={item} addToCart={addToCart} />
          ))
        ) : (
          <h3>No items found... 😕</h3>
        )}
      </div>

      <footer style={{ textAlign: 'center', padding: '20px', marginTop: '50px', background: '#2d3436', color: 'white' }}>
        <p>&copy; 2023 TastyWheels Food Service</p>
      </footer>
    </div>
  );
}

export default App;