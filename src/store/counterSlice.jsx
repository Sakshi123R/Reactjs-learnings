import {createSlice} from "@reduxjs/toolkit"
const initialStateValues={
    count:0
}
export const counterSlice=createSlice({
    name:'counter_redux',
    initialState:initialStateValues,
    reducers:{
        increment:(state,action)=>{
            state.count+=action.payload
        },
         decrement:(state,action)=>{
            state.count-=action.payload
        },
        reset:(state)=>{
            state.count=0
        }

    }
})
export const {increment,decrement,reset}=counterSlice.actions
export default counterSlice.reducer