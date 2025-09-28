import 'dotenv/config'

import express from 'express';
import type { Request, Response } from 'express';
import authRoutes from './routes/authRoutes'
import applicationRoutes from './routes/applicationRoutes'
import { errorHandler } from './middleware/errorHandler';
import { pool } from './models/supabaseModel';


const app = express(); 
const PORT = process.env.PORT || 3000;

app.use(express.json())
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/auth', authRoutes)
app.use('/api/application', applicationRoutes)

app.get('/', (req: Request, res: Response) => {
  res.send('Hello World');
});

app.get('/check-env', (req, res) => {
  res.json({
    pgUri: process.env.PG_URI,
    nodeEnv: process.env.NODE_ENV,
    hasPgUri: !!process.env.PG_URI
  });
});

app.get('/db-health', async (req: express.Request, res: express.Response) => {
    try {
        const result = await pool.query('SELECT NOW()');
        res.json({ 
            status: '✅ Database connected',
            time: result.rows[0].now 
        });
    } catch (error: any) {
        res.status(500).json({ 
            status: '❌ Database connection failed',
            error: error.message 
        });
    }
});

app.use(errorHandler)

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
