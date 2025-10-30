
import React from 'react';
import BookCard from './BookCard';

export default function BookList({ books = [] }) {
  return (
    <div className="book-list">
      {books.map((doc, idx) => (
        <BookCard key={`${doc.key || idx}`} doc={doc} />
      ))}
    </div>
  );
}
