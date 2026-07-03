import React, { createContext, useContext, useEffect, useState } from 'react'
import productsSeed from '../data/products.json'

const ProductsContext = createContext()
const STORAGE_KEY = 'products_v1'

const ProductsProvider = ({ children }) => {
  const [products, setProducts] = useState(productsSeed)

  const addProduct = (product) => {
    const nextId = products.reduce((maxId, item) => Math.max(maxId, item.id), 0) + 1
    setProducts((current) => [{ ...product, id: nextId }, ...current])
  }

  const updateProduct = (product) => {
    setProducts((current) => current.map((item) => (item.id === product.id ? product : item)))
  }

  const deleteProduct = (id) => {
    setProducts((current) => current.filter((item) => item.id !== id))
  }

  const findProductById = (id) => products.find((item) => String(item.id) === String(id))

  return (
    <ProductsContext.Provider value={{ products, addProduct, updateProduct, deleteProduct, findProductById }}>
      {children}
    </ProductsContext.Provider>
  )
}

const useProducts = () => {
  const context = useContext(ProductsContext)
  if (!context) {
    throw new Error('useProducts must be used within ProductsProvider')
  }
  return context
}

export { ProductsProvider, useProducts }
