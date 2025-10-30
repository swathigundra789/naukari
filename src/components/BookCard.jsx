
import React from 'react';

/*
doc fields of interest:
  title, author_name (array), first_publish_year, cover_i, key
cover URL:
  https://covers.openlibrary.org/b/id/<cover_i>-M.jpg
or fallback to /public/fallback-cover.png
*/

export default function BookCard({ doc }) {
  const { title, author_name, first_publish_year, cover_i, key } = doc;

  const coverUrl = cover_i
    ? `https://covers.openlibrary.org/b/id/${cover_i}-M.jpg`
    : '/fallback-cover.png';

  // Open Library doc URL: https://openlibrary.org{key}
  const olUrl = key ? `https://openlibrary.org${key}` : `https://openlibrary.org/search?q=${encodeURIComponent(title)}`;

  return (
    <article className="book-card">
      <a className="cover" href={olUrl} target="_blank" rel="noopener noreferrer">
        <img src={coverUrl} alt={title} onError={(e)=>{e.target.src='/fallback-cover.png'}} />
      </a>
      <div className="book-info">
        <h3 className="title">{title}</h3>
        <p className="author">{author_name ? author_name.join(', ') : 'Unknown author'}</p>
        <p className="year">{first_publish_year ? `First published: ${first_publish_year}` : ''}</p>
        <a className="details" href={olUrl} target="_blank" rel="noopener noreferrer">View on Open Library</a>
      </div>
    </article>
  );
}
