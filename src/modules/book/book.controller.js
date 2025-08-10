import express from 'express';
import { auth } from '../../middleware/authentication.js';
import { validate } from '../../middleware/validation.middleware.js';
import { addBookSchema, updateBookSchema } from './book.validation.js';
import * as BS from './book.service.js';

const bookRouter = express.Router();

bookRouter.post('/', auth, validate(addBookSchema), BS.addBook);
bookRouter.get('/', auth, BS.listBooks);
bookRouter.put('/:id', auth, validate(updateBookSchema), BS.updateBook);
bookRouter.delete('/:id', auth, BS.deleteBook);

export default bookRouter;
