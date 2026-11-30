import React from 'react'
import Button from '@mui/material/Button'
import styles from '../styles/ProductCard.module.css'

const ProductCard = ({ product, onAddToCart }) => {
  return (
    <div
      className={`${styles.card} ${!product.inStock ? styles.outOfStock : ''}`}
    >
      <h3>{product.name}</h3>
      <p>Price: {product.price}</p>
      <p>Status: {product.inStock ? 'In Stock' : 'Out of Stock'}</p>

      <Button
        variant="contained"
        size="small"
        data-testid={'product-' + product.id}
        onClick={() => onAddToCart(product)}
        sx={{ mt: 1, textTransform: 'none', borderRadius: 2 }}
      >
        Add to Cart
      </Button>
    </div>
  )
}

export default ProductCard
