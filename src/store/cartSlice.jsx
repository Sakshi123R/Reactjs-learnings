import {createSlice} from "@reduxjs/toolkit"
const initialStateValues={
    mycartData:localStorage.getItem('mycart')!=undefined?JSON.parse(localStorage.getItem('mycart')):[]
}
export const cartSlice=createSlice({
    name:'addcart',
    initialState:initialStateValues,
    reducers:{
        addupdateCart:(state,action)=>{
            state.mycartData=action.payload
        },
       

    }
})
export const {addupdateCart}=cartSlice.actions
export default cartSlice.reducer