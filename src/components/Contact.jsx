import React from 'react'
import { Table } from 'react-bootstrap'
import { Link, Outlet } from 'react-router-dom'
import ListGroup from 'react-bootstrap/ListGroup';

const Contact = () => {
  return (
    <div>
      <h2>Contact us</h2>
      <Table>
        <tbody>
          <tr>
            <td width={200}>
              <ListGroup as="ul">
      <ListGroup.Item as={Link} to="" active>
        Delhi
      </ListGroup.Item>
      <ListGroup.Item as={Link} to="mumbai" >
        Mumbai
      </ListGroup.Item>
      <ListGroup.Item as={Link} to="bangalore" >
        Bangalore
      </ListGroup.Item>
      </ListGroup>
      </td>
            
            <td>
              <Outlet/>
            </td>
          </tr>
        </tbody>
      </Table>
    </div>
  )
}

export default Contact
