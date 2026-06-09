import React from 'react'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import './ProductCard.css';
import { useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';



function ProductCard({el, ping, setping}) {
  const dispatch=useDispatch();
  return (
    <div className="products-container">
  <div className="products-grid">
     <Card style={{ width: '18rem'}}>
      <Card.Img variant="top" src={el?.imageproduit} />
      <Card.Body>
        <Card.Title>{el?.nomproduit}</Card.Title>
        <Card.Text>{el?.description}</Card.Text>
        <Card.Text>{el?.taille}</Card.Text>
         <Card.Text className="price">{el?.prix} DT</Card.Text>
         <Card.Text>{el?.categorie}</Card.Text>
         <Card.Text>{el?.quantité}</Card.Text>
        
        
    <Link to={`/details/${el?._id}`} className="voir-plus-link">voir plus </Link>

      </Card.Body>
    </Card>
    </div></div>
  )
}

export default ProductCard
