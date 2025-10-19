import React from 'react'
import ProductCard from './component/ProductCard';

const App = () => {

  return (
    <div style={{ textAlign: "center"}}>
      <h1>NCC E-Commerce Products</h1>
      <div className='main-body'>
        <ProductCard
          name = "Smartphone"
          price = "250000"
          image = "https://tse1.mm.bing.net/th/id/OIP.vfj6ScqfJjRjxB1FZuKUBwHaF-?cb=12&rs=1&pid=ImgDetMain&o=7&rm=3"
          inStock = {true}
        />
        <ProductCard
          name = "Wireless Earbuds"
          price = "30000"
          image = "https://m.media-amazon.com/images/I/61YTjEdKlzL.jpg"
          inStock = {false}
        />
        <ProductCard
          name = "Laptop Computer"
          price = "450000"
          image = "https://tse4.mm.bing.net/th/id/OIP.UCTtYV1RbUeHM0ElsYMhpAHaFD?cb=12&rs=1&pid=ImgDetMain&o=7&rm=3"
          inStock = {true}
        />
      </div>
      
    </div>
  )
}

export default App