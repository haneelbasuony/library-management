import transactionModel from '../../DB/models/transaction.model.js';
import bookModel from '../../DB/models/book.model.js';

// Borrow Book
export const borrowBook = async (req, res) => {
  const { userId, bookId } = req.body;

  const book = await bookModel.findById(bookId);
  if (!book) return res.status(404).json({ message: 'Book not found' });
  if (book.availableCopies <= 0)
    return res.status(400).json({ message: 'No copies available' });

  const transaction = await transactionModel.create({
    userId,
    bookId,
    status: 'borrowed',
    borrowDate: new Date(),
  });

  book.availableCopies -= 1;
  await book.save();

  res.status(201).json({ message: 'Book borrowed', transaction });
};

// Return Book
export const returnBook = async (req, res) => {
  const { id } = req.params;

  const transaction = await transactionModel.findById(id);
  if (!transaction)
    return res.status(404).json({ message: 'Transaction not found' });
  if (transaction.status === 'returned')
    return res.status(400).json({ message: 'Book already returned' });

  transaction.status = 'returned';
  transaction.returnDate = new Date();
  await transaction.save();

  const book = await bookModel.findById(transaction.bookId);
  if (book) {
    book.availableCopies += 1;
    await book.save();
  }

  res.status(200).json({ message: 'Book returned', transaction });
};

// List user transactions
export const listUserTransactions = async (req, res) => {
  const transactions = await transactionModel
    .find({ userId: req.user._id })
    .populate('bookId', 'title author publishedYear');

  res.status(200).json(transactions);
};
