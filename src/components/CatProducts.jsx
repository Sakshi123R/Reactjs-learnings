import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
const productData=[
  {id:1,"category":"mens","name":"A","price":2345},
  {id:2,"category":"womens","name":"B","price":3345},
  {id:3,"category":"kids","name":"C","price":5345},
  {id:4,"category":"mens","name":"D","price":4345},
  {id:5,"category":"womens","name":"E","price":345}
]

const CatProducts = () => {
  const[prodData,setProdData]=useState([])
  //prodyctdata is a state,setproddata is method
  const {cat}=useParams()
  useEffect(()=>{
    //filtering from productdata(given info)
    //whenever data is changed we are displaying it here
    //category ke according filter prod
    //one by one it will give you the first row and check is there any categories matched.if matched store in data only.
     const data=productData.filter(prod=>prod.category==cat)
     setProdData(data)//use setproddata to display data
  },[cat])
  return (
    <div>
      <h2>{cat} products</h2>
      {
        prodData.map(prod=>
          <div key={prod.id}>
            Name:{prod.name}<br/>
            Price:Rs.{prod.price}
            <hr/>
          </div>
        )
      }
    </div>
  )
}

export default CatProducts
