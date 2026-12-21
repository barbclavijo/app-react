import React, { useState, useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'

const Login = () => {
  const navigate = useNavigate()
  const { login } = useContext(AuthContext)

  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })
  
const handleSubmit = async (e) => {
  e.preventDefault()
  setError('')

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    setError('Ingresá un email válido')
    return
  }
  if (!form.password) {
    setError('La contraseña es obligatoria')
    return
  }

  try {
    const response = await fetch(`${import.meta.env.VITE_API_URL}/users/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    })
    const data = await response.json()
    if (!response.ok) {
      setError(data.message || 'No se pudo iniciar sesión')
      return
    }
    login(data.token)
    navigate('/')
  } catch (error) {
    console.error(error)
    setError('No se pudo conectar con el servidor')
  }
}
  return (
    <main className='container py-5'>
      <div className='row justify-content-center'>
        <div className='col-md-6'>
          <div className='card shadow'>
            <div className='card-header bg-dark text-white'>Iniciar sesión</div>
            <div className='card-body'>
              {error && <div className='alert alert-danger'>{error}</div>}
              <form onSubmit={handleSubmit}>
                <div className='mb-3'>
                  <label className='form-label'>Email</label>
                  <input name='email' value={form.email} onChange={handleChange} className='form-control' />
                </div>
                <div className='mb-3'>
                  <label className='form-label'>Contraseña</label>
                  <input name='password' type='password' value={form.password} onChange={handleChange} className='form-control' />
                </div>
                <div className='text-end'>
                  <button className='btn btn-primary'>Entrar</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

export default Login
