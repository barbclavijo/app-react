import express from 'express';
import cors from 'cors';
import connectDB from './config/db.js';
import categoryRoutes from './routes/categoryRoutes.js';
import productRoutes from './routes/productRoutes.js';
import userRoutes from './routes/userRoutes.js'

const PORT = process.env.PORT || 5000;
const app = express();
app.use(express.json());
app.use(cors());
connectDB();
app.use('/api/categories', categoryRoutes);
app.use('/api/products', productRoutes);
app.use('/api/users', userRoutes);

app.get('/', (req, res) => {
    res.send('<h1>Servidor Web con Express</h1>');
});

app.listen(PORT, () => {
    console.log(`Servidor en http://localhost:${PORT}`);
});