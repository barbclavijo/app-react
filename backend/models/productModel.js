import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
    nombre: { type: String, required: true },
    precio: { type: Number, required: true },
    descripcion: String,
    imagen: String,
    categoria: { type: mongoose.Schema.Types.ObjectId, ref: 'categories' }
});

export const productModel = mongoose.model('products', productSchema);