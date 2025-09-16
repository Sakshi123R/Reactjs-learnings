import React from 'react'
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import { Link } from 'react-router-dom';


const ProductList = ({product,delPro,addCart}) => {//product is a prop.. . we are accessing prop here and displaying information
  return (
    <div>
       
       <Card style={{ width: '18rem' }}>
      
      <Card.Body>
        <Card.Title>{product.name}</Card.Title>
        <Card.Text>
        Price: {product.price}<br/>
        Quantity: {product.quantity}
        </Card.Text>
        <Button variant="danger" onClick={()=>delPro(product.id)}>Delete</Button>
        &nbsp;
        <Link to={`/editproduct/${product.id}`}className="btn btn-primary">Edit</Link>
        <Button variant="secondary" onClick={()=>addCart(product.id)}>Add Cart</Button>
      </Card.Body>
    </Card>
    </div>
  )
}

export default ProductList
