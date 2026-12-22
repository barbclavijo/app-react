import React, { useState, useEffect } from "react";

const emptyForm = {
  nombre: "",
  precio: "",
  descripcion: "",
  imagen: "",
  categoria: "",
};

const ProductForm = ({ initial, onCancel, onSave }) => {
  const [form, setForm] = useState(emptyForm);
  const [categories, setCategories] = useState([]);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const getCategories = async () => {
      try {
        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/categories`,
        );
        const data = await response.json();
        setCategories(data.data);
      } catch (error) {
        console.error(error);
      }
    };
    getCategories();
  }, []);

  useEffect(() => {
    if (initial)
      setForm({ ...initial, categoria: initial.categoria?._id || "" });
    else setForm(emptyForm);
  }, [initial]);

  const validate = () => {
    const e = {};
    if (form.nombre.trim().length < 3)
      e.nombre = "El nombre debe tener al menos 3 caracteres";
    if (
      form.precio === "" ||
      Number.isNaN(Number(form.precio)) ||
      Number(form.precio) < 0
    )
      e.precio = "Precio inválido";
    if (!form.descripcion.trim()) e.descripcion = "Descripción requerida";
    if (!form.imagen.trim())
      e.imagen = "Nombre de imagen requerido (ej: flash.jpg)";
    if (!form.categoria) e.categoria = "Elegí una categoría";
    return e;
  };
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((s) => ({ ...s, [name]: value }));
    setErrors((s) => ({ ...s, [name]: undefined }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const eObj = validate();
    if (Object.keys(eObj).length) {
      setErrors(eObj);
      return;
    }
    onSave({ ...form, precio: Number(form.precio) });
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="mb-3">
        <label className="form-label">Nombre</label>
        <input
          name="nombre"
          value={form.nombre}
          onChange={handleChange}
          className={`form-control ${errors.nombre ? "is-invalid" : ""}`}
        />
        {errors.nombre && (
          <div className="invalid-feedback">{errors.nombre}</div>
        )}
      </div>

      <div className="mb-3">
        <label className="form-label">Precio</label>
        <input
          name="precio"
          value={form.precio}
          onChange={handleChange}
          className={`form-control ${errors.precio ? "is-invalid" : ""}`}
        />
        {errors.precio && (
          <div className="invalid-feedback">{errors.precio}</div>
        )}
      </div>

      <div className="mb-3">
        <label className="form-label">Imagen (archivo en public/images)</label>
        <input
          name="imagen"
          value={form.imagen}
          onChange={handleChange}
          className={`form-control ${errors.imagen ? "is-invalid" : ""}`}
        />
        {errors.imagen && (
          <div className="invalid-feedback">{errors.imagen}</div>
        )}
      </div>
      <div className="mb-3">
        <label className="form-label">Categoría</label>
        <select
          name="categoria"
          value={form.categoria}
          onChange={handleChange}
          className={`form-select ${errors.categoria ? "is-invalid" : ""}`}
        >
          <option value="">Seleccionar...</option>
          {categories.map((cat) => (
            <option key={cat._id} value={cat._id}>
              {cat.nombre}
            </option>
          ))}
        </select>
        {errors.categoria && (
          <div className="invalid-feedback">{errors.categoria}</div>
        )}
      </div>
      <div className="mb-3">
        <label className="form-label">Descripción</label>
        <textarea
          name="descripcion"
          value={form.descripcion}
          onChange={handleChange}
          className={`form-control ${errors.descripcion ? "is-invalid" : ""}`}
          rows={4}
        />
        {errors.descripcion && (
          <div className="invalid-feedback">{errors.descripcion}</div>
        )}
      </div>

      <div className="d-flex gap-2 justify-content-end">
        <button
          type="button"
          className="btn btn-outline-secondary"
          onClick={onCancel}
        >
          Cancelar
        </button>
        <button type="submit" className="btn btn-primary">
          Guardar
        </button>
      </div>
    </form>
  );
};

export default ProductForm;
