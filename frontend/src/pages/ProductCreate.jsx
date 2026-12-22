import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useProducts } from '../context/ProductsContext'
import ProductForm from '../components/ProductForm'

const ProductCreate = () => {
  const navigate = useNavigate()
  const { addProduct } = useProducts()

  const handleSave = async (product) => {
    try {
      await addProduct(product)
      navigate('/dashboard')
    } catch (error) {
      alert(error.message)
    }
  }

  return (
    <main className='container py-5'>
      <h2>Agregar producto</h2>
      <ProductForm onCancel={() => navigate('/dashboard')} onSave={handleSave} />
    </main>
  )
}

export default ProductCreate