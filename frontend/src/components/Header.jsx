import logo from '../assets/logofinal.png'
import React from 'react'

export const Header = () => {
    return (
        <header className='header'>
            <div className='container py-1'>
                <div className='d-flex flex-column flex-md-row align-items-center justify-content-between gap-3'>
                    <div className='d-flex align-items-center gap-3'>
                        <img src={logo} alt='logo' className='header-logo shadow-sm rounded-circle' />
                        <div>
                            <p className='mb-0 header-subtitle'>Tu tienda de cómics y coleccionables</p>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    )
}

export default Header;