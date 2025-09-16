import {configureStore} from "@reduxjs/toolkit"
import counterReducer from './counterSlice'
import cartReducer from './cartSlice';
const store=configureStore({
    reducer:{
        counter:counterReducer,
        addcart:cartReducer
    }
});
export default store;