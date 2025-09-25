// src/App.jsx
import React, { useState } from "react";

const products = [
  { name: "Mela", price: 0.5 },
  { name: "Pane", price: 1.2 },
  { name: "Latte", price: 1.0 },
  { name: "Pasta", price: 0.7 },
];

export default function App() {
  // stato per i prodotti aggiunti al carrello
  const [addedProducts, setAddedProducts] = useState([]);

  // funzione per aggiungere un prodotto al carrello
  const addToCart = (product) => {
const exist = addedProducts.find((item) => item.name === product.name)
if(!exist){
      setAddedProducts([...addedProducts, product]);
}
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Lista Prodotti</h1>
      <ul>
        {products.map((product, index) => (
          <li key={index} style={{ marginBottom: "10px" }}>
            <strong>{product.name}</strong> – {product.price} €
            <button
              style={{ marginLeft: "10px" }}
              onClick={() => addToCart(product)}
            >
              Aggiungi al carrello
            </button>
          </li>
        ))}
      </ul>

      <h2>Carrello</h2>
      {addedProducts.length === 0 ? (
        <p>Nessun prodotto nel carrello.</p>
      ) : (
        <ul>
          {addedProducts.map((item, index) => (
            <li key={index}>
              {item.name} x {item.price} €
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
