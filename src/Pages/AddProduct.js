import {useState} from 'react'
import TextField from '@mui/material/TextField';
import './AddProduct.css'
import axios from 'axios'

const AddProduct =()=>{

    const [product,setProduct] = useState(
        {
            name: sessionStorage.getItem('name') || "",
            category: sessionStorage.getItem('category') || "",
            price: sessionStorage.getItem('price') || "",
            discountPrice: sessionStorage.getItem('discountPrice') || "",
            offerPercentage: sessionStorage.getItem('offerPercentage') || "",
            ratings: sessionStorage.getItem('ratings') || "",
            ratingUsers: sessionStorage.getItem('ratingUsers') || "",
            Image: sessionStorage.getItem('Image') || "",
            description: sessionStorage.getItem('description') || "",
            stock: sessionStorage.getItem('stock') || "",
            id: sessionStorage.getItem('id') || ""

    
        }
    )

    const Change =(e)=>{
        setProduct({...product, [e.target.name]:e.target.value})
        sessionStorage.setItem(e.target.name, e.target.value)
        console.log(product)
    }

    const handleSubmit=()=>{
        axios.post('http://localhost:5000/addProducts',product)
        .then((res)=> setProduct(res.data))
    }

    const Update =()=>{
        axios.put(`http://localhost:5000/addProducts/${product.id}`,product)
        .then((res)=> setProduct(res.data))
    }

    const Delete =()=>{
        axios.delete(`http://localhost:5000/addProducts/${product.id}`,product)
        
    }

    return(
        <>
        <div className='textField'>
            <TextField onChange={Change} name='id' label="order ID" value={product.id} variant="outlined" />
           <TextField onChange={Change} name='name'  label="name" value={product.name} variant="outlined" />
           <TextField onChange={Change} name='category' label="category" value={product.category} variant="outlined" />
           <TextField onChange={Change} name='price' label="price" value={product.price} variant="outlined" />
           <TextField onChange={Change} name='discountPrice' label="discountPrice" value={product.discountPrice} variant="outlined" />   
        </div>
        <div className='textField'>
            <TextField onChange={Change} name='offerPercentage' label="offerPercentage" value={product.offerPercentage} variant="outlined" />
            <TextField onChange={Change} name='ratings' label="ratings" value={product.ratings} variant="outlined" />
            <TextField onChange={Change} name='ratingUsers' label="ratingUsers" value={product.ratingUsers} variant="outlined" />
            <TextField onChange={Change} name='Image' label="Image" value={product.Image} variant="outlined" />
            <TextField onChange={Change} name='description' label="description" value={product.description} variant="outlined" />           
        </div>
        <div className='textField'>
            <TextField onChange={Change} name='stock' label="stock" value={product.stock} variant="outlined" />
        </div>
        <div className='btn'>
         <button onClick={handleSubmit} >Add Product</button>
         <button onClick={Update} >Update Product</button>
         <button onClick={Delete} >Delete Product</button>
         </div>
        </>
    )
}

export default AddProduct