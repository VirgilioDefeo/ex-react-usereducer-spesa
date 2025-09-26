// src/App.jsx
import React, { useState } from "react";

const products = [
  { name: "Mela", price: 0.5 },
  { name: "Pane", price: 1.2 },
  { name: "Latte", price: 1.0 },
  { name: "Pasta", price: 0.7 },
];

export default function app() {
const [addedProducts, setAddedProducts] = useState([])

const addToCart = (product) => {
  const exist = addedProducts.find((item) => item.name === product.name)
  
  if(!exist){
    setAddedProducts([...addedProducts, {...product, quantity:1}])}
}

  return (
    <div>
      <h1>Lista Della Spesa</h1>
      <div>
        <ul>
          {products.map((product, index) => {
            return(
              <li key={index}>
               <strong>{product.name}</strong> - {product.price}
               <button onClick={() => addToCart(product)} style={{margin:"10px"}}>Aggiungi al carrello</button>
            </li>
            )
          })}
        </ul>
      </div>
      <h2>Prodotti nel Carrello</h2>
      <ul>
        {addedProducts.map((item, index) => ( 
          <li key={index}>{item.name} - {item.price} x {item.quantity}</li>
        ))}
      </ul>
    </div>
  )
}