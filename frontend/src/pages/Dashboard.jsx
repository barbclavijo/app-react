import React, { useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'
import { useProducts } from '../context/ProductsContext'

const Dashboard = () => {
  const navigate = useNavigate()
  const { user, isAdmin } = useContext(AuthContext)
  const { products, deleteProduct } = useProducts()

  const handleDelete = async (id) => {
    if (!window.confirm('¿Eliminar producto?')) return
    try {
      await deleteProduct(id)
    } catch (error) {
      alert(error.message)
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
              <button className='btn btn-success' onClick={() => navigate('/dashboard/nuevo')}>Agregar producto</button>
            </div>
          </div>

          <div className='row g-3'>
            {products.map((prod) => (
              <div key={prod._id} className='col-12 col-md-6'>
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
                          <button className='btn btn-sm btn-primary' onClick={() => navigate(`/dashboard/editar/${prod._id}`)}>Editar</button>
                          <button className='btn btn-sm btn-danger' onClick={() => handleDelete(prod._id)}>Eliminar</button>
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