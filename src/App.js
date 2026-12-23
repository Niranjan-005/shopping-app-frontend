import './App.css';
import Header from './Header';
import Footer from './Pages/Footer';
import Home from './Pages/Home';
import Shop from './Pages/Shop';
import Category from './Pages/Category';
import AddProduct from './Pages/AddProduct';
import Cart from './Pages/Cart';
import { Routes, Route, BrowserRouter } from 'react-router-dom';

function App() {
  return (
    <BrowserRouter>
      <div>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/category" element={<Category />} />
          <Route path="/add-product" element={<AddProduct />} />
          <Route path="/cart" element={<Cart />} />
        </Routes>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
