import router from 'express';
import { registerNewBook, getAllBooks, getById, deleteBookById   } from '../controller/books.controller.js';

const bookRouter = router();

bookRouter.route('/')
.get(getAllBooks)
.post(registerNewBook)

bookRouter.route('/:bookId')
.get(getById)
.delete(deleteBookById)


export default bookRouter;