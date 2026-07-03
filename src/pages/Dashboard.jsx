import React, { useContext, useEffect, useState } from 'react'
import { AuthContext } from '../context/AuthContext'
import productsSeed from '../data/products.json'
import ProductForm from '../components/ProductForm'

const STORAGE_KEY = 'products_v1'

const Dashboard = () => {
  const { user, isAdmin } = useContext(AuthContext)
  const [products, setProducts] = useState([])
  const [editing, setEditing] = useState(null)
  const [adding, setAdding] = useState(false)

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) setProducts(JSON.parse(raw))
    else setProducts(productsSeed)
  }, [])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(products))
  }, [products])

  const handleDelete = (id) => {
    if (!window.confirm('¿Eliminar producto?')) return
    setProducts((p) => p.filter((x) => x.id !== id))
  }

  const handleSave = (product) => {
    if (product.id) {
      setProducts((p) => p.map((it) => (it.id === product.id ? product : it)))
      setEditing(null)
    } else {
      const nextId = products.reduce((m, r) => Math.max(m, r.id), 0) + 1
      setProducts((p) => [{ ...product, id: nextId }, ...p])
      setAdding(false)
    }
  }

  return (
    <main className='container py-5'>
      <h2>Dashboard</h2>
      <p>Bienvenido {user?.nombre}</p>

      {isAdmin ? (
        <>
          <div className='d-flex justify-content-between align-items-center mb-3'>
            <h4>Gestión de productos</h4>
            <div>
              <button className='btn btn-success' onClick={() => setAdding(true)}>Agregar producto</button>
            </div>
          </div>

          {(adding || editing) && (
            <div className='card mb-4'>
              <div className='card-body'>
                <ProductForm initial={editing || null} onCancel={() => { setAdding(false); setEditing(null); }} onSave={handleSave} />
              </div>
            </div>
          )}

          <div className='row g-3'>
            {products.map((prod) => (
              <div key={prod.id} className='col-12 col-md-6'>
                <div className='card'>
                  <div className='row g-0 align-items-center'>
                    <div className='col-4'>
                      <img src={`/images/${prod.imagen}`} className='img-fluid rounded-start' alt={prod.nombre} />
                    </div>
                    <div className='col-8'>
                      <div className='card-body'>
                        <h5 className='card-title'>{prod.nombre}</h5>
                        <p className='card-text text-muted'>{prod.descripcion.substring(0, 100)}...</p>
                        <div className='d-flex gap-2'>
                          <button className='btn btn-sm btn-primary' onClick={() => setEditing(prod)}>Editar</button>
                          <button className='btn btn-sm btn-danger' onClick={() => handleDelete(prod.id)}>Eliminar</button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      ) : (
        <div className='alert alert-secondary'>Contenido para usuario regular.</div>
      )}
    </main>
  )
}

export default Dashboard
