import React from 'react'
import './Home.css'
import {Link} from 'react-router-dom'

const Home =()=>{

    const category = [
        { name: "Wallet", img:"https://cdn.cartpe.in/images/category_image_sm/6a2bd28384d08.png"},
        { name: "Women's Shoes", img:"https://cdn.cartpe.in/images/category_image_sm/6a2bdc34209e5.png"},
        { name: "Men's Shoe", img:"https://cdn.cartpe.in/images/category_image_sm/6a2bb5e1c16b3.png"},
        { name: "Premium Sunglasses", img:"https://cdn.cartpe.in/images/category_image_sm/6a2b9b38c03fd.png"},
        { name: "Shorts", img:"https://cdn.cartpe.in/images/category_image_sm/6a2c026c6a5ec.png"},
        { name: "Premium Sweatshirts", img:"https://cdn.cartpe.in/images/category_image_sm/6a2ba1e99ae2f.png"},
        { name: "Hoodies", img:"https://cdn.cartpe.in/images/category_image_sm/6a2bce20552eb.png"},
        { name: "Trowsers", img:"https://cdn.cartpe.in/images/category_image_sm/6a2bd6648d04c.png"}
    ]  

    

    return (
    <section className="trending-section">
      <div className="trending-header">
        <h1>Trending Category</h1>
      </div>

      <div className="trending-grid">
        {category.map((i, index) => {
          return (
            <div className="trending-box" key={i.id || index}>
              <div className="img-wrapper">
                <img src={i.img} alt={i.name} />
              </div>
              <div className="title-wrapper">
                <h4>{i.name}</h4>
              </div>
            </div>
          );
        })}
      </div>

      <div className="trending-footer">
        <Link to='category'><button className="view-all-btn">View All Categories</button></Link>
      </div>
    </section>
  );

}
export default Home