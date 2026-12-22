import './App.css'
import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Nav from './components/Nav'
import Footer from './components/Footer'
import Home from './pages/Home'
import Contact from './pages/Contact'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Detail from './pages/Detail'
import NotFound from './pages/NotFound'
import ProtectedRoute from './components/ProtectedRoute'
import ProductCreate from './pages/ProductCreate'
import ProductEdit from './pages/ProductEdit'

function App() {
  return (
    <>
      <Header />
      <Nav />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/login' element={<Login />} />
        <Route path='/dashboard' element={<ProtectedRoute adminOnly={true}><Dashboard /></ProtectedRoute>} />
        <Route path='/dashboard/nuevo' element={<ProtectedRoute adminOnly={true}><ProductCreate /></ProtectedRoute>} />
        <Route path='/dashboard/editar/:id' element={<ProtectedRoute adminOnly={true}><ProductEdit /></ProtectedRoute>} />
        <Route path='/detail/:id' element={<Detail />} />
        <Route path='*' element={<NotFound />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App
