import checkConnectionDB from './DB/connectionDB.js';
import bookRouter from './modules/book/book.controller.js';
import transactionRouter from './modules/transaction/transaction.controller.js';
import userRouter from './modules/user/user.controller.js';

const bootstrap = (app, express) => {
  app.use(express.json());

  checkConnectionDB();

  app.use('/user', userRouter);
  app.use('/book', bookRouter);
  app.use('/transaction', transactionRouter);

  app.use((req, res, next) => {
    res.status(404).json({
      sucess: false,
      message: 'API end point not found',
    });
  });

  app.use((err, req, res, next) => {
    const statusCode = err.statusCode || 500;

    res.status(statusCode).json({
      success: false,
      message: err.message || 'Internal Server Error',
      ...(err.errors && { errors: err.errors }),
    });
  });
};

export default bootstrap;
