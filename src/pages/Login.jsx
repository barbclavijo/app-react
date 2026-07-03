import React, { useState, useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import users from '../data/users.json'
import { AuthContext } from '../context/AuthContext'

const Login = () => {
  const navigate = useNavigate()
  const { login } = useContext(AuthContext)

  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    const found = users.find((u) => u.email === form.email && u.password === form.password)
    if (!found) {
      setError('Credenciales inválidas')
      return
    }

    // login with user object
    login({ id: found.id, nombre: found.nombre, email: found.email, role: found.role })
    navigate('/')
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
