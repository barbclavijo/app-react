import express from 'express';
import { productModel } from '../models/productModel.js';
import { verifyToken } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.get('/', async (req, res) => {
    try {
        const products = await productModel.find().populate('categoria');
        res.json({ status: 'success', data: products });
    } catch (error) {
        res.status(500).json({ status: 'error', data: [] });
        console.error(error);
    }
});

router.get('/:id', async (req, res) => {
    try {
        const product = await productModel.findById(req.params.id).populate('categoria');
        if (product) {
            return res.json({ status: 'success', data: product });
        }
        return res.status(404).json({ status: 'error', data: {} });
    } catch (error) {
        res.status(500).json({ status: 'error', data: [] });
        console.error(error);
    }
});

router.post('/', verifyToken, async (req, res) => {
    try {
        const newProduct = new productModel(req.body);
        const data = await newProduct.save();
        res.status(201).json({ status: 'success', data });
    } catch (error) {
        res.status(500).json({ status: 'error', data: [] });
        console.error(error);
    }
});

router.put('/:id', verifyToken, async (req, res) => {
    try {
        const product = await productModel.findByIdAndUpdate(req.params.id, req.body, { returnDocument: 'after', runValidators: true });
        if (product) {
            return res.json({ status: 'success', data: product });
        }
        return res.status(404).json({ status: 'error', data: {} });
    } catch (error) {
        res.status(500).json({ status: 'error', data: [] });
        console.error(error);
    }
});

router.delete('/:id', verifyToken, async (req, res) => {
    try {
        const product = await productModel.findByIdAndDelete(req.params.id);
        if (product) {
            return res.json({ status: 'success', data: product });
        }
        return res.status(404).json({ status: 'error', data: {} });
    } catch (error) {
        res.status(500).json({ status: 'error', data: [] });
        console.error(error);
    }
});

export default router;