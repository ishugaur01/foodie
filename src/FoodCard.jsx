import React from 'react';

const FoodCard = ({ item, addToCart }) => {
  return (
    <div style={{ width: '280px', border: '1px solid #eee', borderRadius: '15px', padding: '10px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
      <img src={item.img} alt={item.name} style={{ width: '100%', height: '180px', borderRadius: '10px', objectFit: 'cover' }} />
      <h3>{item.name}</h3>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: '20px', fontWeight: 'bold' }}>₹{item.price}</span>
        <button 
          onClick={() => addToCart(item)}
          style={{ background: '#55efc4', border: 'none', padding: '8px 15px', borderRadius: '5px', cursor: 'pointer' }}
        >
          Add +
        </button>
      </div>
    </div>
  );
};
export default FoodCard;