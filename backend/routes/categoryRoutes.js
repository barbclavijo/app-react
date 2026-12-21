import express from 'express';
import { categoryModel } from '../models/categoryModel.js';
import { verifyToken } from '../middlewares/authMiddleware.js'


const router = express.Router();

router.get('/', async (req, res) => {
    try {
        const categories = await categoryModel.find();
        res.json({ status: 'success', data: categories });
    } catch (error) {
        res.status(500).json({ status: 'error', data: [] });
        console.error(error);
    }
});

router.post('/', verifyToken, async (req, res) => {
    try {
        const newCategory = new categoryModel(req.body);
        const data = await newCategory.save();
        res.status(201).json({ status: 'success', data });
    } catch (error) {
        res.status(500).json({ status: 'error', data: [] });
        console.error(error);
    }
});

router.get('/:id', async (req, res) => {
    try {
        const category = await categoryModel.findById(req.params.id);
        if (category) {
            return res.json({ status: 'success', data: category });
        }
        return res.status(404).json({ status: 'error', data: {} });
    } catch (error) {
        res.status(500).json({ status: 'error', data: [] });
        console.error(error);
    }
});

router.put('/:id', verifyToken, async (req, res) => {
    try {
        const category = await categoryModel.findByIdAndUpdate(req.params.id, req.body, { returnDocument: 'after', runValidators: true });
        if (category) {
            return res.json({ status: 'success', data: category });
        }
        return res.status(404).json({ status: 'error', data: {} });
    } catch (error) {
        res.status(500).json({ status: 'error', data: [] });
        console.error(error);
    }
});

router.delete('/:id', verifyToken, async (req, res) => {
    try {
        const category = await categoryModel.findByIdAndDelete(req.params.id);
        if (category) {
            return res.json({ status: 'success', data: category });
        }
        return res.status(404).json({ status: 'error', data: {} });
    } catch (error) {
        res.status(500).json({ status: 'error', data: [] });
        console.error(error);
    }
});

export default router;