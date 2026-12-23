import React from 'react'
import { useState,useEffect } from 'react'
import axios from 'axios'
import './Shop.css'

const Shop =()=>{

    const [product,setProduct] = useState([])

useEffect(()=>{
     axios.get("http://localhost:5000/addProducts")
     .then((res)=> setProduct(res.data))
})

    return (
    <section className="product-section">
      <div className="product-header">
        <input placeholder='Search'/>
      </div>
      <div className="product-grid">
        {product.map((i, index) => {
          return (
            <div className="product-box" key={i._id || i.id || index}>
              <div className="product-img-wrapper">
                <img src={i.Image} alt="Product" />
              </div>
              <div className="product-price-wrapper">
                <p className='product-name'>{i.name}</p>
                <p className="product-price">
                       ₹{i.discountPrice}{' '}
                    <span style={{ color: 'grey', fontWeight: '400', textDecoration: 'line-through', marginLeft: '8px' }}>
                       ₹{i.price}
                    </span>
                </p>

                <button>Buy Now</button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );

}
export default Shop