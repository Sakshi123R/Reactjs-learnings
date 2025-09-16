
import { createContext, lazy,Suspense } from 'react';
import Container from 'react-bootstrap/Container';
import {BrowserRouter as Router,Routes,Route} from 'react-router-dom'
const Home=lazy(()=>import("./components/Home"))
const About=lazy(()=>import("./components/About"))
const Counter=lazy(()=>import("./components/Counter"))
const Contact=lazy(()=>import("./components/Contact"))
const Mumbai=lazy(()=>import("./components/Mumbai"))
const Delhi=lazy(()=>import("./components/Delhi"))
const Bangalore=lazy(()=>import("./components/Bangalore"))
const NotFound=lazy(()=>import("./components/NotFound"))
import Products from './components/products';
const CatProducts=lazy(()=>import("./components/CatProducts"))
 import MenuBar from "./components/MenuBar";
// import Home from "./components/Home";
 import React from 'react'
import AddProduct from './components/AddProduct';
import EditProduct from './components/EditProduct';
import Formik from './components/Formik';
import LocalData from './components/LocalData';
import Counter2 from './components/Counter2';
const Posts=lazy(()=>import ('./components/Posts'));



//creating context
export const MyContext=createContext()

//import Posts from './components/Posts';
// import About from "./components/About";
// import Counter from "./components/Counter";
// import Contact from "./components/Contact";
// import NotFound from "./components/NotFound";
// import Delhi from "./components/Delhi"
// import Mumbai from "./components/Mumbai";
// import Bangalore from "./components/Bangalore";
// import CatProducts from "./components/CatProducts";

const App = () => {
  const data={name:'Sakshi',age:36}
  return (
    <div>
      <MyContext.Provider value={data}>
      <Router>
      <MenuBar/>
      <section>
        <Container>
          {/* dynamic components when url is matched with router */}
          <Suspense fallback={<div>Loading..</div>}>
        <Routes>
        <Route path="" element={<Home/>}/>
        <Route path="about" element={<About/>}/>
        <Route path="counter" element={<Counter/>}/>
        <Route path="categoryproducts/:cat" element={<CatProducts/>}/>
        <Route path="posts" element={<Posts/>}></Route>
        <Route path="products" element={<Products/>}></Route>
        <Route path="addproduct" element={<AddProduct/>}></Route>
        <Route path="editproduct/:id" element={<EditProduct/>}></Route>
        <Route path="formik" element={<Formik/>}></Route>
        <Route path="local" element={<LocalData/>}></Route>
        <Route path="counter_redux" element={<Counter2/>}></Route>

        <Route path="contact" element={<Contact/>}>
        
        <Route path="" element={<Delhi/>}/>
        <Route path="mumbai" element={<Mumbai/>}/>
        <Route path="bangalore" element={<Bangalore/>}/>
        
        </Route>
        <Route path="*" element={<NotFound/>}/>
        
      </Routes>
      </Suspense>
        </Container>
      </section>
      </Router>
      </MyContext.Provider>
      </div>
      
      // {/* <section> */}
      //   {/* dynamic components when url is matched with router */}
      //   {/* <Home/> */}
      // {/* </section> */}
   
  )
}

export default App

