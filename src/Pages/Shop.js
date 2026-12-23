import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Shop.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

const Shop = () => {
  const [product, setProduct] = useState([]);
  const [search, setSearch] = useState('');

  // Page load aagumbodhu products fetch pannum
  useEffect(() => {
    axios.get(`${API_URL}/addProducts`)
      .then((res) => setProduct(res.data))
      .catch((err) => console.error(err));
  }, []);

  // Add to Cart click panna backend-ku data pogum
  const AddtoCart = (item) => {
    const cartData = {
      id: item._id || item.id,
      name: item.name,
      price: item.price,
      discountPrice: item.discountPrice,
      Image: item.Image
    };

    axios.post(`${API_URL}/cart`, cartData)
      .then(() => {
        alert(`${item.name} added to cart!`);
      })
      .catch((err) => console.error("Cart error:", err));
  };

  // Search filter
  const filteredProducts = product.filter((item) =>
    item.name?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="product-section">
      <div className="product-header">
        <input
          placeholder="Search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="product-grid">
        {filteredProducts.map((i, index) => (
          <div className="product-box" key={i._id || i.id || index}>
            <div className="product-img-wrapper">
              <img src={i.Image} alt={i.name || "Product"} />
            </div>
            <div className="product-price-wrapper">
              <p className="product-name">{i.name}</p>
              <p className="product-price">
                ₹{i.discountPrice}{' '}
                <span style={{ color: 'grey', fontWeight: '400', textDecoration: 'line-through', marginLeft: '8px' }}>
                  ₹{i.price}
                </span>
              </p>

              <button onClick={() => AddtoCart(i)}>Add to Cart</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Shop;
