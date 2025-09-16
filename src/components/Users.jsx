// import React, { useEffect, useState } from 'react'
// import axios from 'axios'
import Table from 'react-bootstrap/Table';
import useFetchData from '../custom_hooks/useFetchData';

const Users = () => {
    // const[userData,setUserData]=useState([])
     const userData=useFetchData("https://jsonplaceholder.typicode.com/users")
  //   useEffect(()=>{
  //   const API="https://jsonplaceholder.typicode.com/users"
  //   const dataFetch=async()=>{
  //     try{
  //       let userData=await axios.get(API)
  //       setUserData(userData.data)
  //     }
  //     catch(err){
  //       console.log(err)
  //     }
  //   }
  
  //   dataFetch()
  // },[])
  
    // axios.get(API)
    // .then(res=>{
    //     console.log(res.data)
    //     setUserData(res.data)
    // })
    // .catch(err=>console.log(err))
    // },[])
  return (
    <div>
      <h2>users details</h2>
      <Table striped bordered hover>
      <thead>
        <tr>
          
          <th>S.No</th>
          <th>Name</th>
          <th>Email</th>
          <th>Phone</th>
          <th>Website</th>
        </tr>
      </thead>
      <tbody>
        {userData.map((user,ind)=>
        <tr key={user.id}>
            <td> {ind+1}</td>
            <td>{user.name}</td>
            <td>{user.email}</td>
            <td>{user.phone}</td>
            <td>{user.website}</td>
            
            </tr>
        )
            }
      </tbody>
     
    </Table>
    </div>
  )
}

export default Users
