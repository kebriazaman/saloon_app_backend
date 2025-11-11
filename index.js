import express from 'express';
import morgan from 'morgan';
import authRoutes from './routes/auth.routes.js';


const app = express();

const PORT = 3000;


app.use(morgan('dev'));
app.use(express.json());

app.use('/api/auth', authRoutes)

app.listen(PORT, () => {
    console.log(`Server is running on PORT ${PORT}`)
});