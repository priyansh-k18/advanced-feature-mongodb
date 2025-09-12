import dotenv from 'dotenv';
dotenv.config();
import express from 'express';
import { connectionToDb } from './database/db.js';
const app = express();
import productsRoutes from './routes/products-routes.js'
import booksRoutes from './routes/books-routes.js'



//connect to database
connectionToDb();



//use middleware 
app.use(express.json());

app.use('/products',productsRoutes);
app.use('/reference',booksRoutes);







const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`server is live on port ${PORT}`);
});