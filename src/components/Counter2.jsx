import React from 'react'
import { Button } from 'react-bootstrap'
import {useDispatch, useSelector} from 'react-redux'
import { increment,decrement,reset } from '../store/counterSlice'

const Counter2 = () => {
  const {count}=useSelector(state=>state.counter)
  const dispatch=useDispatch()
  return (
    <div>
     <h2>Redux Counter Example</h2>  
     <p> The redux counter is {count}</p>
     <Button variant='primary' onClick={()=> dispatch(increment(2))} className='m-1'>++</Button>
     <Button variant='primary' onClick={()=> dispatch(decrement(2))} className='m-1'>--</Button>
     <Button variant='primary' onClick={()=> dispatch(reset())}>Reset</Button>
        </div>
  )
}

export default Counter2
