import express from 'express';
import dotenv from 'dotenv';
import webhookRouter from './routes/webhook';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Routes
app.use('/webhook', webhookRouter);

app.get('/health', (req, res) => {
    res.status(200).json({ status: 'OK', message: 'Agent Hub is active' });
});

app.listen(Number(PORT), '0.0.0.0', () => {
    console.log(`[Agent Hub] Server is running on port ${PORT}`);
});

export default app;
