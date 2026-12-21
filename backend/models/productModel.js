import mongoose from 'mongoose';


const productSchema = new mongoose.Schema({
    nombre: { type: String, required: true, minlength: 3 },
    precio: { type: Number, required: true, min: 0 },
    descripcion: { type: String, required: true },
    imagen: { type: String, required: true },
    categoria: { type: mongoose.Schema.Types.ObjectId, ref: 'categories', required: true }
});

export const productModel = mongoose.model('products', productSchema);