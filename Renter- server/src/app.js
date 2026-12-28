import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';
import { errorMiddleware } from './middlewares/error.middleware.js';
import authRoutes from './modules/auth/auth.routes.js';
import listingRoutes from './modules/listings/listing.routes.js';
import bookingRoutes from './modules/bookings/booking.routes.js';

const app = express();

app.use(helmet());

app.use(cors({
    origin: (origin, callback) => {
        if (!origin || origin === 'http://localhost:5173' || origin.endsWith('.vercel.app')) {
            callback(null, true);
        } else {
            callback(new Error('Not allowed by CORS'));
        }
    },
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true
}));

app.use(express.json({ limit: '10mb' }));
app.use(morgan('dev'));
app.use('/api', rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 300
}));

app.get('/', (req, res) => {
    res.json({ 
        success: true,
        message: 'Welcome to the Renter API'
    });
});

app.use('/api/auth', authRoutes);
app.use('/api/listings', listingRoutes);
app.use('/api/bookings', bookingRoutes);

app.use(errorMiddleware);

export default app;
