import React, { createContext, useContext, useEffect, useState } from 'react'
import { AuthContext } from './AuthContext'

const ProductsContext = createContext()
const API_URL = `${import.meta.env.VITE_API_URL}/products`

const ProductsProvider = ({ children }) => {
  const { token } = useContext(AuthContext)
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  const getProducts = async () => {
    try {
      const response = await fetch(API_URL)
      const data = await response.json()
      setProducts(data.data)
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    getProducts()
  }, [])

  const sendRequest = async (url, method, body) => {
    const response = await fetch(url, {
      method,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: body ? JSON.stringify(body) : undefined
    })
    const data = await response.json()
    if (!response.ok) throw new Error(data.message || 'No se pudo completar la operación')
    await getProducts()
  }

  const addProduct = (product) => sendRequest(API_URL, 'POST', product)
  const updateProduct = (product) => sendRequest(`${API_URL}/${product._id}`, 'PUT', product)
  const deleteProduct = (id) => sendRequest(`${API_URL}/${id}`, 'DELETE')

  const findProductById = (id) => products.find((item) => item._id === id)

  return (
    <ProductsContext.Provider value={{ products, loading, addProduct, updateProduct, deleteProduct, findProductById }}>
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