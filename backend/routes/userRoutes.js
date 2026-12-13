import express from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { userModel } from '../models/userModel.js';

const router = express.Router();

router.post('/register', async (req, res) => {
    try {
        const { nombre, email, password, role } = req.body;
        const existUser = await userModel.findOne({ email });
        if (existUser) {
            return res.status(400).json({ status: 'error', message: 'El usuario ya existe' });
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = new userModel({ nombre, email, password: hashedPassword, role });
        const user = await newUser.save();
        res.status(201).json({ status: 'success', data: user });
    } catch (error) {
        console.error(error);
        res.status(500).json({ status: 'error' });
    }
});

router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await userModel.findOne({ email });
        if (!user) {
            return res.status(401).json({ status: 'error', message: 'Credenciales inválidas' });
        }
        const isValidPassword = await bcrypt.compare(password, user.password);
        if (!isValidPassword) {
            return res.status(401).json({ status: 'error', message: 'Credenciales inválidas' });
        }
        const token = jwt.sign(
            { id: user._id, email: user.email, nombre: user.nombre, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: '1h' }
        );
        res.json({ status: 'success', token });
    } catch (error) {
        console.error(error);
        res.status(500).json({ status: 'error' });
    }
});

export default router;