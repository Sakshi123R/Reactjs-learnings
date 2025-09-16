import React, { useContext, useEffect, useState } from 'react'
import { deleteProduct, getAllProducts } from '../services/ProductService'
import { Container,Row,Col } from 'react-bootstrap'
import ProductList from './ProductList'
import CartContext from '../context/CartContext'
import { useDispatch } from 'react-redux'
import { addupdateCart } from '../store/cartSlice'

const Products = () => {
  const [prodData,setProdData]=useState([])//by default data is blank
  const dispatch=useDispatch()
  //using cartcontext
  const{updateCart}=useContext(CartContext)
 useEffect(()=>{
//products ia a parent component and productlist is a child component
   getAllProducts()
   .then(res=>
    {
    console.log(res.data)
    setProdData(res.data)
  })
  .catch(err=>console.log(err))
  },[])
  const delPro=(id)=>{
    if(confirm("Do you want to delete?")){
      deleteProduct(id)
      .then(res=>{
        if(res.data){
          //from current product data i want to remove that product which is deleted then want to update products in setprod data..
          const data=prodData.filter(prod=>prod.id!=id)
          setProdData(data)
          alert("Product Deleted")
        }
      })
      .catch(err=>console.log(err))
    }
  }
  const addCart=(id)=>{
    if(localStorage.getItem('mycart')!=undefined){
      let arr=JSON.parse(localStorage.getItem('mycart'))
      if (arr.includes(id)){
        alert("product is already in the cart")
      }
      else{
        arr.push(id)
      localStorage.setItem('mycart',JSON.stringify(arr))
      updateCart(arr)
      dispatch(addupdateCart(arr))
      alert("product is added to the cart successfully")
     // window.location.reload()

      }

    }
    else{
      let arr=[]
      arr.push(id)
      localStorage.setItem('mycart',JSON.stringify(arr))
      alert("product is added to the cart successfully")
    }
  }
  return (
    <div>
      <h2>Latest Products</h2>
      <Container>
        <Row>
        {/* creating prop */}
             {prodData.map(prod=>
             <Col key={prod.id} xs={4}> 
             <ProductList product={prod} delPro={delPro} addCart={addCart}/>
             </Col>)}
        </Row>
      </Container>
    </div>
  )
}

export default Products
