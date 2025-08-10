import bookModel from '../../DB/models/book.model.js';

export const addBook = async (req, res) => {
  try {
    const book = await bookModel.create(req.body);
    res.status(201).json({ message: 'Book added', book });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const listBooks = async (req, res) => {
  try {
    const { sortBy } = req.query;
    const sortOptions = {};
    if (sortBy === 'title') sortOptions.title = 1;
    if (sortBy === 'publishedYear') sortOptions.publishedYear = 1;

    const books = await bookModel.find().sort(sortOptions);
    res.status(200).json(books);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const updateBook = async (req, res) => {
  try {
    const book = await bookModel.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!book) return res.status(404).json({ message: 'Book not found' });
    res.status(200).json({ message: 'Book updated', book });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const deleteBook = async (req, res) => {
  try {
    const book = await bookModel.findByIdAndDelete(req.params.id);
    if (!book) return res.status(404).json({ message: 'Book not found' });
    res.status(200).json({ message: 'Book deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
