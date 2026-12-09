import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import logger from './middlewares/logger.js';
import { notFound, errorHandler } from './middlewares/errors.js';
import usersRouter from './routes/users.js';
import booksRouter from './routes/books.js';

const {
    PORT = 3005,
    API_URL = '127.0.0.1',
    MONGO_URL = 'mongodb://127.0.0.1:27017/library',
} = process.env;

const app = express();

app.use(cors({ origin: /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/ }));
app.use(logger);
app.use(express.json());

app.use('/users', usersRouter);
app.use('/books', booksRouter);

app.use(notFound);
app.use(errorHandler);

try {
    await mongoose.connect(MONGO_URL);
    console.log(`MongoDB подключена: ${MONGO_URL}`);
    app.listen(PORT, API_URL, () => {
        console.log(`Сервер запущен по адресу http://${API_URL}:${PORT}`);
    });
} catch (error) {
    console.error('Не удалось подключиться к MongoDB:', error.message);
    process.exit(1);
}
