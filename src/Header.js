import React from 'react';
import './Header.css';
import { FiSearch, FiShoppingBag, FiUser, FiHeart } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <>
      <div className='scroll-container'>
        <marquee>Free shipping. Easy Exchange Available. 200/- Advance Required For Confirmation</marquee>
      </div>
      <div className='header-container'>
        <div className='logo'>
          <img
            height='76px'
            src="https://cdn.cartpe.in/images/store_logo_sm/69906fd20664a.jpeg"
            alt="Shopping Zone Logo"
          />
        </div>
        <div>
          <div className='menu'>
            <Link to='/'>home</Link>
            <Link to='/shop'>shop</Link>
            <Link to='/category'>category</Link>
          </div>
        </div>
        <div className='icons'>
          <FiSearch />
          <FiUser />
          <FiHeart />
          <Link style={{ color: 'white', textDecoration: 'none' }} to='/cart'>
            <FiShoppingBag />
          </Link>
          <Link
            style={{
              color: 'white',
              textDecoration: 'none',
              backgroundColor: 'rgba(206, 207, 209, 0.33)',
              padding: '3px',
              borderRadius: '10px'
            }}
            to='/add-product'
          >
            Add Product
          </Link>
        </div>
      </div>
    </>
  );
};

export default Header;
