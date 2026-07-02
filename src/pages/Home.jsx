import React from 'react'
import ProductCard from '../components/ProductCard'
import products from '../data/products.json'

const Home = () => {
  return (
    <main className='container py-5'>
      <div className='row align-items-center mb-4'>
        <div className='col-md-8'>
          <h2 className='display-6 fw-bold'>Colección de cómics y libros</h2>
          <p className='text-muted'>Explora nuestra selección de productos de DC, Marvel y héroes clásicos con precios y descripciones reales.</p>
        </div>
      </div>

      <div className='row g-4'>
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </main>
  )
}

export default Home
