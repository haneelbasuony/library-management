import { Router } from 'express';
import * as TS from './transaction.service.js';
import { validate } from '../../middleware/validation.middleware.js';
import { borrowSchema } from './transaction.validation.js';
import { auth } from '../../middleware/authentication.js';

const transactionRouter = Router();

transactionRouter.post('/borrow', auth, validate(borrowSchema), TS.borrowBook);

transactionRouter.put('/return/:id', auth, TS.returnBook);

transactionRouter.get('/user', auth, TS.listUserTransactions);

export default transactionRouter;
