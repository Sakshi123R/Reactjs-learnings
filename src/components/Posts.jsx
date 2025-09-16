import React, { useEffect, useState } from 'react'

const Posts = () => {
    const API="https://jsonplaceholder.typicode.com/posts"
    const [postData,setpostData]=useState([])
    //POSTDATA IS A STATE AND SETPOSTDATA IS A HANDLER.
    //when a component is load call api. it will give you the response. convert it into json we 
    // can receive exact data for checking purpose data is coming or not then updating data into setpost data.
    //if there is any error occur display it in console.
//mounting----whenever a component is load.
    useEffect(()=>{
        fetch(API)
        .then(res=>res.json())
        .then(data=>{
            console.log(data)
            setpostData(data)
        })
        .catch(err=>console.log(err))

    },[]);
  return (
<div>
    <h1> jsonplaceholder POSTS</h1>
    {postData.map(post=>
     <div key={post.id}>
        <h4>{post.title}</h4>
        <p>{post.body}</p>
        <hr/>
    </div>
    )}
</div>
)
}

export default Posts
