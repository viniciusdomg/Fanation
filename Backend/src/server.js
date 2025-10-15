import 'dotenv/config'
import express, { json } from 'express';
import cors from 'cors';
import recorteRoutes from './routes/recorteRoutes.js'; 
import authRoutes from './routes/authRoutes.js'; 

const app = express();

app.use(cors());
app.use(json());

app.use('/recortes', recorteRoutes)

app.use('/auth', authRoutes); 

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});