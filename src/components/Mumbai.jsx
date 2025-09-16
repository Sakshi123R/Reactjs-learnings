import React, { useContext } from 'react'
import { MyContext } from '../App'

const Mumbai = () => {
  //get data from context API
  const{name,age}=useContext(MyContext)
  return (
    <div>
   <h2>Mumbai</h2>
   <p> {name} is {age} years old</p>
   </div>
    
  )
}

export default Mumbai
