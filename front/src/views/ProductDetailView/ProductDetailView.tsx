import { IProduct } from '@/types'
import React from 'react'

const ProductDetailView: React.FC<IProduct> = ({name, description, price, image, stock}) => {
  return (
    <div>
      <h1>{name}</h1>
      <img src={image} alt={name} />
      <p>{description}</p>
      <p>Price: ${price}</p>
      <p>Stock: {stock}</p>
    </div>
  )
}

export default ProductDetailView