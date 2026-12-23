import './App.css';
import Header from './Header'
import Footer from './Pages/Footer'
import Home from './Pages/Home'
import Shop from './Pages/Shop'
import Category from './Pages/Category'
import AddProduct from './Pages/AddProduct'
import {Routes,Route, BrowserRouter} from 'react-router'

function App() {
  return (
    <BrowserRouter>
    <div>
      <Header/>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/shop" element={<Shop/>} />
        <Route path="/category" element={<Category/>} />
        <Route path="/add-product" element={<AddProduct/>} />
      </Routes>
      <Footer/>
    </div>
    </BrowserRouter>
  );
}

export default App;
