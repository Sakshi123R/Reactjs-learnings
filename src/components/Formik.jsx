import React from 'react'
import {Form,Button,Alert} from 'react-bootstrap'
import {useFormik} from 'formik'
import * as Yup from 'yup'


const myValidationRules=Yup.object({
       fullName: Yup.string()
         
         .required(' Full Name is Required').matches(/^[a-zA-Z ]+$/,"only alphabets are allowed"),
       mobile: Yup.string()
       
         .required('Mobile is Required').matches(/^[6-9][0-9]{9}$/,"10 digits number allowed start from [6-9]"),
       email: Yup.string().email('Invalid email address').required('Email is Required'),
     })
const Formik = () => {
    const formik=useFormik({
        initialValues:{
            fullName:'',
            email:'',
            mobile:''
        },

        validationSchema:myValidationRules,

        onSubmit:(values)=>{
            console.log(values)
        }

    })
    // Formik and Yup are used together to streamline form management and validation in React applications. Formik handles the complexities of form state, while Yup provides a schema-based validation approach, making it easier to define and enforce rules for user input. 
  return (
    <div>
      <h2>  Form Handling and validations with formik and yup</h2>
      <Form onSubmit={formik.handleSubmit}>
        <Form.Group>
            <Form.Label>
                Full Name
            </Form.Label>
            <Form.Control type='text' name='fullName' onChange={formik.handleChange} onBlur={formik.handleBlur}/>
              {formik.touched.fullName && formik.errors.fullName ? (
         <Alert variant='danger'>{formik.errors.fullName}</Alert>
       ) : null}
        </Form.Group>
         <Form.Group>
            <Form.Label>
                 Email
            </Form.Label>
            <Form.Control type='text' name='email' onChange={formik.handleChange} onBlur={formik.handleBlur}/>
             {formik.touched.email && formik.errors.email ? (
         <Alert variant='danger'>{formik.errors.email}</Alert>
       ) : null}
        </Form.Group>
         <Form.Group>
            <Form.Label>
                Mobile
            </Form.Label>
            <Form.Control type='text'name='mobile'  onChange={formik.handleChange} onBlur={formik.handleBlur}/>
             {formik.touched.mobile && formik.errors.mobile ? (
         <Alert variant='danger'>{formik.errors.mobile}</Alert>
       ) : null}
        </Form.Group>
        <Button type='submit'>Submit</Button>
      </Form>
    </div>
  )
}

export default Formik
