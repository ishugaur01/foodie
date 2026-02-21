import React from 'react';

const CategoryBar = ({ activeCat, setActiveCat }) => {
  const categories = ["All", "Pizza", "Burger", "Rolls", "Dessert"];
  return (
    <div style={{ display: 'flex', justifyContent: 'center', gap: '15px', padding: '20px' }}>
      {categories.map(cat => (
        <button 
          key={cat}
          onClick={() => setActiveCat(cat)}
          style={{ 
            padding: '10px 20px', cursor: 'pointer', borderRadius: '25px', border: '1px solid #ff7675',
            backgroundColor: activeCat === cat ? '#ff7675' : 'white',
            color: activeCat === cat ? 'white' : '#ff7675', fontWeight: 'bold'
          }}
        >
          {cat}
        </button>
      ))}
    </div>
  );
};
export default CategoryBar;