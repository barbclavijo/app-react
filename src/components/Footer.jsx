import React from 'react'

const Footer = () => {
    return (
        <footer className='footer-custom text-white py-5'>
            <div className='container'>
                <div className='row gy-4 align-items-center'>
                    <div className='col-md-6'>
                        <div className='footer-brand'>ComicGood</div>
                        <p className='footer-text'>Comics y coleccionables con un diseño moderno y una experiencia visual agradable.</p>
                        <div className='social-links'>
                            <a href="#" className="social-link"><i className="fab fa-twitter"></i></a>
                            <a href="#" className="social-link"><i className="fab fa-facebook"></i></a>
                            <a href="#" className="social-link"><i className="fab fa-instagram"></i></a>
                            <a href="#" className="social-link"><i className="fab fa-linkedin"></i></a>
                        </div>
                    </div>
                </div>
                <div className='copyright text-center mt-4'>
                    © 2026 ComicGood. Escuela Da Vinci.
                </div>
            </div>
        </footer>
    )
}
export default Footer;