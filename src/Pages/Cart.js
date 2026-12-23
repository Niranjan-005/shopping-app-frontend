import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    axios.get(`${API_URL}/cart`)
      .then((res) => setCartItems(res.data))
      .catch((err) => console.error(err));
  }, []);

  const removeFromCart = (id) => {
    axios.delete(`${API_URL}/cart/${id}`)
      .then(() => {
        setCartItems(cartItems.filter((item) => item._id !== id));
      })
      .catch((err) => console.error("Remove error:", err));
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Your Cart</h2>
      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div>
          {cartItems.map((item, index) => (
            <div
              key={item._id || index}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                borderBottom: '1px solid #ccc',
                padding: '10px 0'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                {item.Image && (
                  <img src={item.Image} alt={item.name} style={{ width: '60px', height: '60px', objectFit: 'cover' }} />
                )}
                <div>
                  <h4>{item.name}</h4>
                  <p>
                    ₹{item.discountPrice}{' '}
                    <span style={{ color: 'grey', textDecoration: 'line-through' }}>₹{item.price}</span>
                  </p>
                </div>
              </div>
              <button
                onClick={() => removeFromCart(item._id)}
                style={{
                  background: 'none',
                  border: 'none',
                  fontSize: '20px',
                  fontWeight: 'bold',
                  color: '#ff4d4d',
                  cursor: 'pointer',
                  padding: '5px 10px'
                }}
                title="Remove item"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Cart;
