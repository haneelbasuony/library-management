import mongoose from 'mongoose';

const bookSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Book title is required'],
      trim: true,
    },
    author: {
      type: String,
      required: [true, 'Author name is required'],
      trim: true,
    },
    publishedYear: {
      type: Number,
      required: [true, 'Published year is required'],
    },
    availableCopies: {
      type: Number,
      required: true,
      default: 1,
    },
  },
  { timestamps: true }
);

const bookModel = mongoose.models.Book || mongoose.model('Book', bookSchema);
export default bookModel;
