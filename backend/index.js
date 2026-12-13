import express from 'express';
import cors from 'cors';

const PORT = 5000;
const app = express();
app.use(express.json());
app.use(cors());

app.get('/', (req, res) => {
    res.send('<h1>Servidor Web con Express</h1>');
});

app.listen(PORT, () => {
    console.log(`Servidor en http://localhost:${PORT}`);
});