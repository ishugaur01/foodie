import React from 'react';

const Navbar = ({ cartCount, searchTerm, setSearchTerm }) => {
  return (
    <nav style={{ display: 'flex', justifyContent: 'space-between', padding: '15px 5%', background: '#2d3436', color: 'white', position: 'sticky', top: 0, zIndex: 100 }}>
      <h2 style={{ color: '#fab1a0' }}>TastyWheels</h2>
      <input 
        type="text" 
        placeholder="Search for food..." 
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={{ width: '40%', padding: '8px', borderRadius: '5px', border: 'none' }}
      />
      <div style={{ fontSize: '20px', cursor: 'pointer' }}>
        🛒 <span style={{ background: '#ff7675', padding: '2px 8px', borderRadius: '50%', fontSize: '14px' }}>{cartCount}</span>
      </div>
    </nav>
  );
};
export default Navbar;