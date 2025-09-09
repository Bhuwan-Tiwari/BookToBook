const Book = require('../models/Book');

const createBook = async (req, res) => {
  try {
    console.log("req body in controller",req.body);
    const { title, author, isbn, published_date } = req.body || {};
    if (!title || !author || !isbn || !published_date) {
      return res.status(400).json({ success: false, message: 'title, author, isbn, published_date are required' });
    }

    const book = await Book.create({
      title,
      author,
      isbn,
      published_date: new Date(published_date),
      user_id: req.user.id
    });

    const d = book.published_date ? new Date(book.published_date) : null;
    const published = d ? d.toISOString().slice(0, 10) : null;
    return res.status(201).json({
      id: book._id,
      title: book.title,
      author: book.author,
      isbn: book.isbn,
      published_date: published,
      user_id: book.user_id
    });
  } catch (error) {
    console.log('error while createBook ', error);
    return res.status(500).json({ success: false, message: 'Internal Server Error' });
  }
};

const getBooks = async (req, res) => {
  try {
    console.log(req.query);
    const { title, author, start_date, end_date } = req.query || {};
    const page = Math.max(parseInt(req.query.page || '1', 10), 1);
    const perPage = Math.max(parseInt(req.query.per_page || '10', 10), 1);

    const filter = { user_id: req.user.id };
    if (title) filter.title = { $regex: title, $options: 'i' };
    if (author) filter.author = { $regex: author, $options: 'i' };
    if (start_date || end_date) {
      filter.published_date = {};
      if (start_date) filter.published_date.$gte = new Date(start_date);
      if (end_date) filter.published_date.$lte = new Date(end_date);
    }

    const total = await Book.countDocuments(filter);
    const books = await Book.find(filter)
      .sort({ published_date: -1 })
      .skip((page - 1) * perPage)
      .limit(perPage);

    return res.status(200).json({
      total,
      page,
      per_page: perPage,
      books: books.map((b) => {
        const dd = b.published_date ? new Date(b.published_date) : null;
        const pd = dd ? dd.toISOString().slice(0, 10) : null;
        return {
          id: b._id,
          title: b.title,
          author: b.author,
          isbn: b.isbn,
          published_date: pd
        };
      })
    });
  } catch (error) {
    console.log('error while getBooks ', error);
    return res.status(500).json({ success: false, message: 'Internal Server Error' });
  }
};

module.exports = { createBook, getBooks };


