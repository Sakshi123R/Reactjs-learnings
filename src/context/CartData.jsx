import React, { useState } from 'react'
import CartContext from './CartContext';

const CartData = ({children}) => {
    const [cartData,setCartData]=useState(localStorage.getItem('mycart')!=undefined?JSON.parse(localStorage.getItem('mycart')):[]);
const updateCart=(data)=>{
    setCartData(data)
}
  return (
    <CartContext.Provider value={{cartData:cartData,updateCart:updateCart}}>
        {children}
    </CartContext.Provider>
  )
}

export default CartData
