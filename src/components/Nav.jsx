import React from 'react'
import { NavLink } from 'react-router-dom'

const Nav = () => {
  return (
    <nav className='navbar navbar-expand-lg navbar-dark bg-dark shadow-sm'>
      <div className='container'>
        <button className='navbar-toggler' type='button' data-bs-toggle='collapse' data-bs-target='#navbarNav' aria-controls='navbarNav' aria-expanded='false' aria-label='Toggle navigation'>
          <span className='navbar-toggler-icon'></span>
        </button>
        <div className='collapse navbar-collapse' id='navbarNav'>
          <ul className='navbar-nav ms-auto gap-2'>
            <li className='nav-item'>
              <NavLink to='/' className={({ isActive }) => `nav-link ${isActive ? 'active' : 'text-white'}`}>Inicio</NavLink>
            </li>
            <li className='nav-item'>
              <NavLink to='/register' className={({ isActive }) => `nav-link ${isActive ? 'active' : 'text-white'}`}>Registro</NavLink>
            </li>
            <li className='nav-item'>
              <NavLink to='/login' className={({ isActive }) => `nav-link ${isActive ? 'active' : 'text-white'}`}>Login</NavLink>
            </li>
            <li className='nav-item'>
              <NavLink to='/contact' className={({ isActive }) => `nav-link ${isActive ? 'active' : 'text-white'}`}>Contacto</NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  )
}

export default Nav