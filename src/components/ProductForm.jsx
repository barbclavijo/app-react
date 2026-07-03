import React, { useState, useEffect } from 'react'

const ProductForm = ({ initial, onCancel, onSave }) => {
  const [form, setForm] = useState({
    id: null,
    nombre: '',
    precio: '',
    descripcion: '',
    imagen: ''
  })

  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (initial) setForm(initial)
    else setForm({ id: null, nombre: '', precio: '', descripcion: '', imagen: '' })
  }, [initial])

  const validate = () => {
    const e = {}
    if (!form.nombre.trim()) e.nombre = 'Nombre requerido'
    if (!form.precio || Number.isNaN(Number(form.precio))) e.precio = 'Precio inválido'
    if (!form.descripcion.trim()) e.descripcion = 'Descripción requerida'
    if (!form.imagen.trim()) e.imagen = 'Nombre de imagen requerido (ej: flash.jpg)'
    return e
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((s) => ({ ...s, [name]: value }))
    setErrors((s) => ({ ...s, [name]: undefined }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const eObj = validate()
    if (Object.keys(eObj).length) {
      setErrors(eObj)
      return
    }
    onSave({ ...form, precio: Number(form.precio) })
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className='mb-3'>
        <label className='form-label'>Nombre</label>
        <input name='nombre' value={form.nombre} onChange={handleChange} className={`form-control ${errors.nombre ? 'is-invalid' : ''}`} />
        {errors.nombre && <div className='invalid-feedback'>{errors.nombre}</div>}
      </div>

      <div className='mb-3'>
        <label className='form-label'>Precio</label>
        <input name='precio' value={form.precio} onChange={handleChange} className={`form-control ${errors.precio ? 'is-invalid' : ''}`} />
        {errors.precio && <div className='invalid-feedback'>{errors.precio}</div>}
      </div>

      <div className='mb-3'>
        <label className='form-label'>Imagen (archivo en public/images)</label>
        <input name='imagen' value={form.imagen} onChange={handleChange} className={`form-control ${errors.imagen ? 'is-invalid' : ''}`} />
        {errors.imagen && <div className='invalid-feedback'>{errors.imagen}</div>}
      </div>

      <div className='mb-3'>
        <label className='form-label'>Descripción</label>
        <textarea name='descripcion' value={form.descripcion} onChange={handleChange} className={`form-control ${errors.descripcion ? 'is-invalid' : ''}`} rows={4} />
        {errors.descripcion && <div className='invalid-feedback'>{errors.descripcion}</div>}
      </div>

      <div className='d-flex gap-2 justify-content-end'>
        <button type='button' className='btn btn-outline-secondary' onClick={onCancel}>Cancelar</button>
        <button type='submit' className='btn btn-primary'>Guardar</button>
      </div>
    </form>
  )
}

export default ProductForm
