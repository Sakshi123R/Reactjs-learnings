import React, { useState } from 'react'
import {Button,Form} from 'react-bootstrap';

const Delhi = () => {
  const[state,setState]=useState({fullname:'',mobile:''})
  const handler=(event)=>{
    //whenever you write anything in any control.. with the help of handler we can access values of each 
    // control with the help of event.target
  //const { name, value } = event.target is a JavaScript syntax utilizing destructuring assignment. 
  // It extracts the name and value properties from the event.target object, which typically
  //  represents an HTML element that triggered an event.
  // This syntax is commonly used to access the name and value of form elements.
//When an event occurs on an HTML element, such as a change in an input field, the event.target property 
// refers to that specific element. If the element has name and value attributes, their values can be directly 
// extracted using destructuring.


    const{name,value}=event.target// it will take na,e and value from each control.
    console.log(name+"---"+value)
  setState({...state,[name]:value})//spread operator. (...state)
  //data is updated in state and we are getting updated data. 
  // for eg. 8 then 89 then 891.. state is updating in every field.
  //will store previous value of state and also will add current value.
  }
  const handleSubmit=(event)=>{
    //, when a form is submitted, the default behavior is to refresh the page. By using event.preventDefault() 
    // within the form's 
    // submit event handler, this default behavior can be prevented, 
   event.preventDefault()
   console.log(state)
  }
  
  return (
    <div>
      Delhi
      <h2>Form handling</h2>
      <Form onSubmit={handleSubmit}>
      <Form.Group>
        <Form.Label>Full Name</Form.Label>
        <Form.Control type="text" placeholder="Enter your name" name='fullname' onChange={handler} />
      </Form.Group>

      <Form.Group>
        <Form.Label>Mobile</Form.Label>
        <Form.Control type="text" placeholder="Enter your number" name='mobile' onChange={handler}/>
      </Form.Group>

      <Button type='submit'>Send</Button>
      </Form>
    </div>
  )
}

export default Delhi
