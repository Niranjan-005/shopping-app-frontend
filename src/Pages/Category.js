import React from 'react'
import './Home.css'
import './Category.css'

const Category =()=>{

    const categories = [
        { name: "Wallet", img:"https://cdn.cartpe.in/images/category_image_sm/6a2bd28384d08.png"},
        { name: "Women's Shoes", img:"https://cdn.cartpe.in/images/category_image_sm/6a2bdc34209e5.png"},
        { name: "Men's Shoe", img:"https://cdn.cartpe.in/images/category_image_sm/6a2bb5e1c16b3.png"},
        { name: "Premium Sunglasses", img:"https://cdn.cartpe.in/images/category_image_sm/6a2b9b38c03fd.png"},
        { name: "Shorts", img:"https://cdn.cartpe.in/images/category_image_sm/6a2c026c6a5ec.png"},
        { name: "Premium Sweatshirts", img:"https://cdn.cartpe.in/images/category_image_sm/6a2ba1e99ae2f.png"},
        { name: "Hoodies", img:"https://cdn.cartpe.in/images/category_image_sm/6a2bce20552eb.png"},
        { name: "Trowsers", img:"https://cdn.cartpe.in/images/category_image_sm/6a2bd6648d04c.png"},
        { name: "Watches for Men's", img:"https://cdn.cartpe.in/images/category_image_sm/6a2bd9f92b575.png"},
        { name: "Cargos", img:"https://cdn.cartpe.in/images/category_image_sm/6a2bdba493c00.png"},
        { name: "Premium Track Suits", img:"https://cdn.cartpe.in/images/category_image_sm/6a2bd63834623.png"},
        { name: "Track Pants", img:"https://cdn.cartpe.in/images/category_image_sm/6a2bcdaa8470b.png"},
        { name: "Jeans", img:"https://cdn.cartpe.in/images/category_image_sm/6a2bcc3ad530a.png"},
        { name: "Shirts", img:"http://cdn.cartpe.in/images/category_image_sm/6a2bc8f274a9d.png"},
        { name: "T-Shirts", img:"https://cdn.cartpe.in/images/category_image_sm/6a2bc796a71ed.png"},
        { name: "Loafers Or Formals", img:"https://cdn.cartpe.in/images/category_image_sm/6a2bd9f261f01.png"},
        { name: "Sandals/chappals", img:"https://cdn.cartpe.in/images/category_image_sm/6a2bde26db1b3.png"},
        { name: "Loafers", img:"https://cdn.cartpe.in/images/category_image_sm/6a2ba34a5c1cf.png"},
        { name: "Cap", img:"https://cdn.cartpe.in/images/category_image_sm/6a2bdaa43f991.png"},
        { name: "Jackets", img:"https://cdn.cartpe.in/images/category_image_sm/6a2bd05b9bd64.png"},
        { name: "Ladies Watch", img:"https://cdn.cartpe.in/images/category_image_sm/6ab3673ebd41d.jpg"},
        { name: "hand Bags", img:"https://cdn.cartpe.in/images/category_image_sm/6a2bcfbbde64d.png"},
        { name: "Frames", img:"https://cdn.cartpe.in/images/category_image_sm/6a2bdb32b4de3.png"},
        { name: "Flipflop/Crocs", img:"https://cdn.cartpe.in/images/category_image_sm/6a2bd7697b723.png"},
        { name: "Belts", img:"https://cdn.cartpe.in/images/category_image_sm/6a2bd5b782368.png"},
        { name: "Premium Shoes", img:"https://cdn.cartpe.in/images/category_image_sm/6a2bd5a91364a.png"},
        { name: "Fashion Accessories", img:"https://cdn.cartpe.in/images/category_image_sm/6a2bf0aba0265.png"}
    ]

    

    return (
    <section className="category-section">
      {/* Thevaipatta section heading inga add pannikalam */}
      <h2 className="section-title">Categories</h2>

      <div className="grid-container">
        {categories.map((i, index) => {
          return (
            <div className="box" key={i.id || index}>
              <img src={i.img} alt={i.name} />
              <h4>{i.name}</h4>
            </div>
          );
        })}
      </div>
    </section>
  );

}
export default Category