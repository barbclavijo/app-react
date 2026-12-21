import React from 'react'
import { Link } from 'react-router-dom'

const ProductCard = ({ product }) => {
  const priceText = new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS'
  }).format(product.precio)

  return (
    <div className='col-12 col-md-6 col-lg-4'>
      <div className='card h-100 shadow-sm border-0 product-card'>
        <img src={`/images/${product.imagen}`} className='card-img-top product-image' alt={product.nombre} />
        <div className='card-body d-flex flex-column'>
          <h5 className='card-title'>{product.nombre}</h5>
          <div className='mt-auto d-flex justify-content-between align-items-center'>
            <span className='fw-bold text-primary'>{priceText}</span>
            <Link to={`/detail/${product._id}`} className='btn btn-sm btn-outline-primary'>Ver detalle</Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductCard
