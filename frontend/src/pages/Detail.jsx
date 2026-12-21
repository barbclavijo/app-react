import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { useProducts } from '../context/ProductsContext'

const Detail = () => {
  const { id } = useParams()
  const { findProductById, loading } = useProducts()
  const product = findProductById(id)

  if (loading) return <main className='container py-5'>Cargando...</main>

  if (!product) {
    return (
      <main className='container py-5'>
        <div className='alert alert-warning'>Producto no encontrado.</div>
        <Link to='/' className='btn btn-secondary'>Volver</Link>
      </main>
    )
  }

  return (
    <main className='container py-5'>
      <div className='row g-4'>
        <div className='col-md-6'>
          <div className='product-detail-image-wrapper mb-3'>
            <img src={`/images/${product.imagen}`} alt={product.nombre} className='product-detail-image rounded shadow-sm' />
          </div>
        </div>
        <div className='col-md-6'>
          <h2>{product.nombre}</h2>
          <p className='text-muted fs-5'>{new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS' }).format(product.precio)}</p>
          <div className='card shadow-sm border-0'>
            <div className='card-body'>
              <h5>Descripción</h5>
              <p>{product.descripcion}</p>
              <Link to='/' className='btn btn-dark mt-3'>Volver al catálogo</Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

export default Detail
