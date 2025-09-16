import React from 'react'
import { Button } from 'react-bootstrap'

const LocalData = () => {
    const setData=()=>{
        if(localStorage.getItem('mydata')!=undefined){
            alert("Data already exists")
        }
        else{
            localStorage.setItem('mydata',"Dummy Data")
            alert("Data stored successfully")
        }
    }
    const getData=()=>{
       if(localStorage.getItem('mydata')!=undefined){
            let data=localStorage.getItem('mydata')
            alert(data)
        }
        else{
            
            alert("no data found")
        }
    }
    const removeData=()=>{
       if(localStorage.getItem('mydata')!=undefined){
          localStorage.removeItem('mydata')
          alert("Data removed from local storage")
        }
        else{
            
            alert("no data found")
        }
    }
  return (
    <div>
      <h2>Local Data Storage</h2>

      <Button variant='primary' 
      onClick={()=>setData()}>
        Set data</Button>
       <Button variant='primary' onClick={()=>getData()}>Get data</Button>
        <Button variant='primary' onClick={()=>removeData()}>Remove data</Button>

    </div>
  )
}

export default LocalData
