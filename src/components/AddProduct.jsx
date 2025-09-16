import React from 'react'
import { Form,Button } from 'react-bootstrap'
import { AddProducts } from '../services/ProductService'
import { useNavigate } from 'react-router-dom'
import { useFormik } from 'formik'
import * as Yup from 'yup'


const myValidationRules1=Yup.object({
    
       name: Yup.string()
         
         .matches(/^[a-zA-Z ]+$/,"only alphabets are allowed"),
         
       price: Yup.string()
       
         .matches(/^[0-9]$/,"numbers are allowed"),
          quantity: Yup.string()
       
         .matches(/^[0-9]$/,"numbers are allowed"),
       
     })
const AddProduct = () => {
    // const[state,setstate]=useState({name:'',price:'',quantity:''})
    //usenavigation hook  for redirect
    const navigate=useNavigate();//creating instance of it and navigate to products
    // const handler=(event)=>{//you can access name and value of that particular field
    //     const {name,value}=event.target//so that name,price and quantity is updated into state
    //     setstate({...state,[name]:value})
    // }
    // const handlerSubmit=()=>{
    //     event.preventDefault()//we are getting state data whenever we click on submit button
    //     console.log(state)
    //     //now we need to send data into backend server so that products are stored into backend
    //     AddProducts(state)
    //     .then(res=>{
    //         if(res.data){
    //          alert("product added")
    //          //redirect to products route
    //          navigate('/products')
    //         }
    //     })
    //     .catch(err=>console.log(err))
    // }
    const formik=useFormik({
        initialValues:{
           name:'' ,
           price:'',
           quantity:''
        },
        validationSchema:myValidationRules1,
        onSubmit:(values)=>{
            //we are getting state data whenever we click on submit button
        
         //now we need to send data into backend server so that products are stored into backend
         AddProducts(values)
         .then(res=>{
             if(res.data){
              alert("product added")
             //redirect to products route
            navigate('/products')
            }
        })
        .catch(err=>console.log(err))
     }
        
})
  return (
    <div>
      <h2>AddProduct</h2>
      <Form onSubmit={formik.handleSubmit}>
        <Form.Group>
            <Form.Label>
                Name
            </Form.Label>
            <Form.Control type='text' name='name' onChange={formik.handleChange}/>
             {formik.touched.name && formik.errors.name ? (
         <Alert variant='danger'>{formik.errors.name}</Alert>
       ) : null}
        </Form.Group>
        <Form.Group>
            <Form.Label>
                Price
            </Form.Label>
            <Form.Control type='number' name='price' onChange={formik.handleChange}/>
             {formik.touched.price && formik.errors.price ? (
         <Alert variant='danger'>{formik.errors.price}</Alert>
       ) : null}
        </Form.Group>
        <Form.Group>
            <Form.Label>
                Quantity
            </Form.Label>
            <Form.Control type='number' name='quantity' onChange={formik.handleChange}/>
             {formik.touched.quantity && formik.errors.quantity ? (
         <Alert variant='danger'>{formik.errors.quantity}</Alert>
       ) : null}
        </Form.Group>
        <br/>
        <Button variant='success' type='submit'>Submit</Button>      </Form>
    </div>
  )
}

export default AddProduct
