import React, { useContext, useState } from 'react'
import { Navigate } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'

const Contact = () => {
  const { isAdmin } = useContext(AuthContext)
  const [form, setForm] = useState({ nombre: '', numero: '', email: '', mensaje: '' })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('')

  const validate = () => {
    const newErrors = {}

    if (!form.nombre.trim()) newErrors.nombre = 'El nombre es obligatorio.'
    if (!form.numero.trim()) {
      newErrors.numero = 'El teléfono es obligatorio.'
    } else if (!/^\+?[0-9\s-]{7,20}$/.test(form.numero)) {
      newErrors.numero = 'Ingrese un teléfono válido.'
    }

    if (!form.email.trim()) {
      newErrors.email = 'El email es obligatorio.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = 'Ingrese un email válido.'
    }

    if (!form.mensaje.trim()) {
      newErrors.mensaje = 'El mensaje no puede estar vacío.'
    } else if (form.mensaje.length > 500) {
      newErrors.mensaje = 'El mensaje debe tener como máximo 500 caracteres.'
    }

    return newErrors
  }

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }))
    }
  }

  if (isAdmin) {
    return <Navigate to='/dashboard' replace />
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const validationErrors = validate()

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      setStatus('')
      return
    }

    setStatus('Tu mensaje se envió correctamente. ¡Gracias por contactarnos!')
    setForm({ nombre: '', numero: '', email: '', mensaje: '' })
    setErrors({})
  }

  return (
    <main className='container py-5'>
      <div className='row justify-content-center my-5'>
        <div className='col-md-8 col-lg-6'>
          <div className='card shadow-lg border-0 rounded'>
            <div className='card-header bg-dark text-white'>
              <h3 className='mb-0'>Contacto</h3>
            </div>
            <div className='card-body'>
              {status && (
                <div className='alert alert-success alert-dismissible fade show' role='alert'>
                  {status}
                  <button type='button' className='btn-close' onClick={() => setStatus('')} aria-label='Close'></button>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate>
                <div className='mb-3'>
                  <label htmlFor='nombre' className='form-label'>Nombre</label>
                  <input
                    type='text'
                    className={`form-control ${errors.nombre ? 'is-invalid' : ''}`}
                    id='nombre'
                    name='nombre'
                    value={form.nombre}
                    onChange={handleChange}
                  />
                  {errors.nombre && <div className='invalid-feedback'>{errors.nombre}</div>}
                </div>

                <div className='mb-3'>
                  <label htmlFor='numero' className='form-label'>Teléfono</label>
                  <input
                    type='tel'
                    className={`form-control ${errors.numero ? 'is-invalid' : ''}`}
                    id='numero'
                    name='numero'
                    value={form.numero}
                    onChange={handleChange}
                  />
                  {errors.numero && <div className='invalid-feedback'>{errors.numero}</div>}
                </div>

                <div className='mb-3'>
                  <label htmlFor='email' className='form-label'>Email</label>
                  <input
                    type='email'
                    className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                    id='email'
                    name='email'
                    value={form.email}
                    onChange={handleChange}
                  />
                  {errors.email && <div className='invalid-feedback'>{errors.email}</div>}
                </div>

                <div className='mb-3'>
                  <label htmlFor='mensaje' className='form-label'>Mensaje</label>
                  <textarea
                    className={`form-control ${errors.mensaje ? 'is-invalid' : ''}`}
                    id='mensaje'
                    name='mensaje'
                    rows='6'
                    maxLength='500'
                    value={form.mensaje}
                    onChange={handleChange}
                  />
                  <div className='form-text'>Máximo 500 caracteres.</div>
                  {errors.mensaje && <div className='invalid-feedback'>{errors.mensaje}</div>}
                </div>

                <div className='text-end'>
                  <button type='submit' className='btn btn-dark fw-bold mt-3 px-4'>ENVIAR</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

export default Contact
