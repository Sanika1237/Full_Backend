
import express from 'express';
import dotenv from 'dotenv';
import userRoutes from './routes/user';
import healthRoutes from './routes/health';
import { tenantMiddleware } from './middleware/tenant';
import { rateLimiter } from './middleware/rateLimiter';

dotenv.config();

const app = express();
app.use(express.json());

app.use(rateLimiter);
app.use(tenantMiddleware);

app.use('/users', userRoutes);
app.use('/health', healthRoutes);

app.listen(process.env.PORT, () => {
  console.log('Server running');
});
