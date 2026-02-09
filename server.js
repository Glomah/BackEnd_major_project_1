import express from 'express';
import dotenv from 'dotenv';
dotenv.config();
const app = express();

//CONTROLLERS
import { createUsersTable } from './controller/users.controller.js';
import { registerNewBook } from './controller/books.controller.js';
import { createNewPurchase } from './controller/purchases.controller.js';
// import { chaptersTableReview } from './controller/chapters.controller.js';


//ROUTERS
import userRouter  from './routes/user.route.js';
import bookRouter from './routes/books.route.js';
import purchaseRouter from './routes/purchase.routes.js';
// import chaptersRouter from './routes/chapters.route.js';


const PORT = process.env.PORT || 3001;
app.use(express.json());


//APIs
createUsersTable;
app.use('/api/users', userRouter);

registerNewBook;
app.use('/api/books', bookRouter);

// chaptersReview;
// app.use('/api/books', chaptersRouter);

createNewPurchase;
app.use('/api/purchase', purchaseRouter)




app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});