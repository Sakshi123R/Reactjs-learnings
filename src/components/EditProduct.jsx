import React, { useEffect, useState } from 'react'
import { Form,Button } from 'react-bootstrap'
import { AddProducts, getProductById, updateProduct } from '../services/ProductService'
import { useNavigate, useParams } from 'react-router-dom'

const EditProduct = () => {
    const {id}=useParams()//useparams because we are using id as a parameter
    const[state,setstate]=useState({name:'',price:'',quantity:''})
    useEffect(()=>{
        //whenever a parameter comes we are getting productdetails from that parameter and updating to my state.
        //we can print that data with the help of value
             getProductById(id)
             .then(res=>setstate(res.data))
             .catch(err=>console.log(err))
    },[id])
    //usenavigation hook  for redirect
    const navigate=useNavigate()//creating instance of it and navigate to products
    const handler=(event)=>{//you can access name and value of that particular field
        const {name,value}=event.target//so that name,price and quantity is updated into state
        setstate({...state,[name]:value})
    }
    const handlerSubmit=()=>{
        event.preventDefault()//we are getting state data whenever we click on submit button
        
        //now we need to send data into backend server so that products are stored into backend
        updateProduct(id,state)
        .then(res=>{
            if(res.data){
             alert("product updated")
             //redirect to products route
             navigate('/products')
            }
        })
        .catch(err=>console.log(err))
    }
  return (
    <div>
      <h2>EditProduct</h2>
      <Form onSubmit={handlerSubmit}>
        <Form.Group>
            <Form.Label>
                Name
            </Form.Label>
            <Form.Control type='text' name='name' onChange={handler} value={state.name}/>
        </Form.Group>
        <Form.Group>
            <Form.Label>
                Price
            </Form.Label>
            <Form.Control type='number' name='price' onChange={handler} value={state.price}/>
        </Form.Group>
        <Form.Group>
            <Form.Label>
                Quantity
            </Form.Label>
            <Form.Control type='number' name='quantity' onChange={handler} value={state.quantity}/>
        </Form.Group>
        <br/>
        <Button variant='success' type='submit'>Submit</Button>      </Form>
    </div>
  )
}

export default EditProduct
