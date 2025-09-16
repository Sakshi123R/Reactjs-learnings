//we are communicating with backend apis that is products.json in server folder.
//creating methods here to required in crud application
import axios from "axios";
const API="http://localhost:3000/products"
const getAllProducts=()=>{
    return axios.get(API)//for calling API
}
const getProductById=(id)=>{
    return axios.get(`${API}/${id}`)//passing id through api. so that data can fetch through url.
}

const AddProducts=(data)=>{
    return axios.post(API,data)
}
const deleteProduct=(id)=>{
    return axios.delete(`${API}/${id}`)//sending id through url
}
const updateProduct=(id,data)=>{
    return axios.put(`${API}/${id}`,data)


}
export{getAllProducts,getProductById,AddProducts,deleteProduct,updateProduct}//to display product in many of the components
