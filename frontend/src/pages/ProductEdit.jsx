import React from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useProducts } from '../context/ProductsContext'
import ProductForm from '../components/ProductForm'

const ProductEdit = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { findProductById, updateProduct, loading } = useProducts()
  const product = findProductById(id)

  const handleSave = async (data) => {
    try {
      await updateProduct(data)
      navigate('/dashboard')
    } catch (error) {
      alert(error.message)
    }
  }

  if (loading) return <main className='container py-5'>Cargando...</main>
  if (!product) return <main className='container py-5'>Producto no encontrado.</main>

  return (
    <main className='container py-5'>
      <h2>Editar producto</h2>
      <ProductForm initial={product} onCancel={() => navigate('/dashboard')} onSave={handleSave} />
    </main>
  )
}

export default ProductEdit