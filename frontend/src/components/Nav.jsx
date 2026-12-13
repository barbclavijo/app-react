import React, { useContext } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'

const Nav = () => {
  const { user, logout, isAuthenticated, isAdmin } = useContext(AuthContext)
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <nav className='navbar navbar-expand-lg navbar-dark bg-dark shadow-sm'>
      <div className='container'>
        <button className='navbar-toggler' type='button' data-bs-toggle='collapse' data-bs-target='#navbarNav' aria-controls='navbarNav' aria-expanded='false' aria-label='Toggle navigation'>
          <span className='navbar-toggler-icon'></span>
        </button>
        <div className='collapse navbar-collapse' id='navbarNav'>
          <ul className='navbar-nav ms-auto gap-2 align-items-center'>
            <li className='nav-item'>
              <NavLink to='/' className={({ isActive }) => `nav-link ${isActive ? 'active' : 'text-white'}`}>Inicio</NavLink>
            </li>
            {!isAdmin && (
              <li className='nav-item'>
                <NavLink to='/contact' className={({ isActive }) => `nav-link ${isActive ? 'active' : 'text-white'}`}>Contacto</NavLink>
              </li>
            )}
            {isAuthenticated ? (
              <>
                {isAdmin && (
                  <li className='nav-item'>
                    <NavLink to='/dashboard' className={({ isActive }) => `nav-link ${isActive ? 'active' : 'text-white'}`}>Dashboard</NavLink>
                  </li>
                )}
                <li className='nav-item'>
                  <NavLink className='nav-link text-white' onClick={handleLogout}>Cerrar Sesión</NavLink>
                </li>
              </>
            ) : (
              <>
                <li className='nav-item'>
                  <NavLink to='/login' className={({ isActive }) => `nav-link ${isActive ? 'active' : 'text-white'}`}>Login</NavLink>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  )
}

export default Nav