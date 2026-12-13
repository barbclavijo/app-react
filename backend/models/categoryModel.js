import mongoose from 'mongoose';

const categorySchema = new mongoose.Schema({
    nombre: { type: String, required: true, unique: true }
});

export const categoryModel = mongoose.model('categories', categorySchema);