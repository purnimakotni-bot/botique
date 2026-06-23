import { useState } from "react"
import "./App.css"
import Navbar from "./components/Navbar"
import ProductCard from "./components/ProductCard"
import Cart from "./components/Cart"

import saree from "./assets/saree.jpg"
import lehenga from "./assets/lehenga.jpg"
import kurti from "./assets/kurti.jpg"

function App() {
  const products = [
    { name: "Red Saree", price: 2500, image: saree },
    { name: "Designer Lehenga", price: 5000, image: lehenga },
    { name: "Kurti", price: 1200, image: kurti }
  ]

  const [cart, setCart] = useState([])

  function addToCart(product) {
    setCart([...cart, product])
  }

  return (
    <div>
      <Navbar />

      <h1 className="title">Our Boutique Collection</h1>

      <div className="main-container">
        <div className="products">
          {products.map((product, index) => (
            <ProductCard
              key={index}
              product={product}
              addToCart={addToCart}
            />
          ))}
        </div>

        <Cart cart={cart} />
      </div>
    </div>
  )
}

export default App