import React, { useContext} from 'react'
import { Link } from 'react-router-dom'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import CartContext from '../context/CartContext';
import { useSelector } from 'react-redux';


const MenuBar = () => {
  const category=["mens","womens","kids","xyz","abc"]
  const {count}=useSelector(state=>state.counter)
  const {mycartData}=useSelector(state=>state.addcart)

  //const[count,setCount]=useState(0)
  const{cartData}=useContext(CartContext)
  // useEffect(()=>{
  //   if(localStorage.getItem('mycart')!=undefined){
  //     let arr=JSON.parse(localStorage.getItem('mycart'))
  //     setCount(arr.length)
  //   }
  // })
  
  return (
    <div>
         <Navbar expand="lg" className="bg-body-tertiary">
      <Container>
        <Navbar.Brand  as={Link} to="/">My application</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/">Home</Nav.Link>
            <Nav.Link  as={Link} to="/counter">Counter</Nav.Link>
            <Nav.Link  as={Link} to="/about">About Us</Nav.Link>
            <Nav.Link  as={Link} to="/contact">Contact Us</Nav.Link>
            <Nav.Link  as={Link} to="/posts">Posts</Nav.Link>
            <Nav.Link  as={Link} to="/products">Products</Nav.Link>
            <Nav.Link  as={Link} to="/addproduct">Add Product</Nav.Link>
            <Nav.Link  as={Link} to="/formik">Formik</Nav.Link>
            <Nav.Link  as={Link} to="/counter_redux">Counter Redux Example{count>0 && <>({count})</>}</Nav.Link>
            <Nav.Link  as={Link} to="/local">Local Data</Nav.Link>
             {/* <Nav.Link  as={Link} to="/cart">Cart {count>0 && <>({count})</>}</Nav.Link> */}
              <Nav.Link  as={Link} to="/cart">Cart {cartData.length>0 && <>({cartData.length})</>}</Nav.Link>
              <Nav.Link  as={Link} to="/cart"> Redux Cart {mycartData.length>0 && <>({mycartData.length})</>}</Nav.Link>

            <NavDropdown title="Category" id="basic-nav-dropdown">
              {category.map((val,ind)=>
              <NavDropdown.Item as={Link} to={`/categoryproducts/${val}`} key={ind}>{val}</NavDropdown.Item>)}

            
            </NavDropdown>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
      {/* <nav>
        <ul>
            <li><Link to="/">Home</Link></li>
             <li>   <Link to="/counter">Counter</Link></li>
               <li> <Link to="/about">About</Link></li>
               <li> <Link to="/contact">Contact</Link></li>
        </ul>
      </nav> */}
    </div>
  )
}

export default MenuBar
