import React, { useState } from 'react'
import ProductList from './components/ProductList'
import DarkModeToggle from './components/DarkModeToggle'
import Cart from './components/Cart'
import darkStyles from './styles/DarkMode.module.css'

const App = () => {
  const [darkMode, setDarkMode] = useState(false)
  const [cart, setCart] = useState([])
  const [category, setCategory] = useState('all')

  const handleToggleDarkMode = () => {
    setDarkMode((prev) => !prev)
  }

  const handleAddToCart = (product) => {
    setCart((prevCart) => [...prevCart, product])
  }

  const handleCategoryChange = (event) => {
    setCategory(event.target.value)
  }

  return (
    <div
      className={`${darkStyles.app} ${
        darkMode ? darkStyles.dark : darkStyles.light
      }`}
    >
      <h1>🛒 Shopping App</h1>
      <p>
        Welcome! Your task is to implement filtering, cart management, and dark
        mode.
      </p>

      <DarkModeToggle darkMode={darkMode} onToggle={handleToggleDarkMode} />

      <div>
        <label htmlFor="category-filter">Filter by Category: </label>
        <select
          id="category-filter"
          value={category}
          onChange={handleCategoryChange}
        >
          <option value="all">All</option>
          <option value="Fruits">Fruits</option>
          <option value="Dairy">Dairy</option>
        </select>
      </div>

      <ProductList category={category} onAddToCart={handleAddToCart} />

      <Cart cart={cart} />
    </div>
  )
}

export default App
