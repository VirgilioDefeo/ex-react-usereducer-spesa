// src/App.jsx
import React, { useState } from "react";

const products = [
  { name: "Mela", price: 0.5 },
  { name: "Pane", price: 1.2 },
  { name: "Latte", price: 1.0 },
  { name: "Pasta", price: 0.7 },
];

export default function App() {
  const [addedProducts, setAddedProducts] = useState([])



  const updateProductQuantity = (name, quantity) => {
    if(quantity < 1 || isNaN(quantity)){
      return
    }
    setAddedProducts(curr => curr.map(p => p.name === name ? {...p, quantity} : p ))
  }
  const addToCart = (product) => {
    const exist = addedProducts.find((item) => item.name === product.name)
    if(exist){
      updateProductQuantity(exist.name, exist.quantity + 1)
      return; 
    }
      setAddedProducts([...addedProducts, {...product, quantity:1}])
  } 
  const removeFromCart = (product) => {
setAddedProducts(curr => curr.filter(p => p.name !== product.name))
  }
  const totalPay = addedProducts.reduce((acc, product) => acc + (product.price * product.quantity), 0)
  return(
    <div>
      <h1>Lista della spesa</h1>
      <ul>
        {products.map((product, index) => (
          <li key={index}>
            <strong>{product.name}</strong> - {product.price}
            <button onClick={() => addToCart(product)} style={{margin:"10px"}}>Aggiungi al carrello</button>
            <button onClick={() => removeFromCart(product)}>Rimuovi dal carrello</button>
          </li>
        ))}
      </ul>  
        <h2>Carrello</h2>
      {addedProducts.length > 0 && (
        <>
        <ul>
          {addedProducts.map((item, index) => (
            <li key={index}> <p>
              <input 
              type="number"
              value={item.quantity}
              onChange={e => updateProductQuantity(item.name, parseInt(e.target.value))}
              />
              
              </p>
              {item.name} - {item.price} * {item.quantity}</li>
            
          ))}
          <h3>Totale: {totalPay.toFixed(2)} euro</h3>
        </ul> 
        </>
      )}
    </div>
  )
  // creo lo stato per aggiungere prodotti carrello
//   const [addedProducts, setAddedProducts] = useState([])
// const removeFromCart = (product) => {
// const remove = addedProducts.find((item) => item.name === product.name)
// if(!remove) return 
// if(exist.quantity > 1){
//   setAddedProducts(
//     addedProducts.map((item) => 
//     item.name === product.name ? {...item, quantity:item.quantity -1} : item
  
//   )
//   )
// } else {
//   setAddedProducts(addedProducts.filter(item => item.name !== product.name))
// }
// }
//   const addToCart = (product) => {
// const exist = addedProducts.find((item) => item. name === product.name)
// if(!exist){
//   setAddedProducts([...addedProducts, {...product, quantity:1}])
// } else {
//   updateProductQuantity(product.name)
// }
//   }
//   const updateProductQuantity = (productName) => {
//     {setAddedProducts(
//       addedProducts.map((item) => 
//       item.name === productName ? {...item, quantity: item.quantity + 1} : item
//       )
//     )}
    
//   }
//   const total = addedProducts.reduce((acc, item) => acc + item.price * item.quantity, 0)

//   return (
//     <div>
//       <h1>Lista Spesa</h1>
//       <ul>

//         {products.map((product, index) => (
//           <li key={index}> <strong>{product.name}</strong> - {product.price}
//              <button onClick={() => addToCart(product)}>Aggiungi al carrello</button>
//              <button onClick={() => removeFromCart(product)}>Rimuovi dal Carrello</button>
//           </li>
//         ))}      
//       </ul>
//   <h2>Carrello</h2>
//       {addedProducts.length > 0 && (    
//         <>
        
//          <ul>
//           {addedProducts.map((item, index) => (
// <li key={index}>
// {item.name} - {item.price} x {item.quantity}

// </li>
// ))}
//          </ul>
//          <h3>Totale: {total.toFixed(2)} euro</h3>
//         </>
//       )}
//     </div>
//   )
}