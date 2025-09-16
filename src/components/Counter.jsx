import { useState } from "react"


const Counter=()=>{
    const [count,setCount]=useState(0)

    return(
        <div>
            <h2>Counter state example and event handling</h2>
            <p>the counter is {count}</p>
            <button onClick={()=>setCount(val=>val+1)}>++</button>
            <button onClick={()=>setCount(val=>val-1)}>--</button>
            <button onClick={()=>setCount(0)}>reset</button>
        </div>
    )
}
export default Counter