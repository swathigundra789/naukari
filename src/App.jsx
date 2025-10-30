
import React, { useState, useEffect, useCallback } from 'react';
import SearchBar from './components/SearchBar';
import BookList from './components/BookList';

const PAGE_SIZE = 20;

export default function App() {
  const [query, setQuery] = useState('');
  const [books, setBooks] = useState([]); // accumulated docs
  const [page, setPage] = useState(1); // 1-based
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [hasMore, setHasMore] = useState(false);
  const [totalResults, setTotalResults] = useState(0);

  const searchBooks = useCallback(
    async (q, pageNum = 1, append = false) => {
      if (!q || q.trim() === '') {
        setBooks([]);
        setHasMore(false);
        setTotalResults(0);
        return;
      }
      setLoading(true);
      setError('');
      try {
        const offset = (pageNum - 1) * PAGE_SIZE;
        const url = `https://openlibrary.org/search.json?title=${encodeURIComponent(q)}&limit=${PAGE_SIZE}&offset=${offset}`;
        const res = await fetch(url);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        const docs = data.docs || [];
        setTotalResults(data.numFound || 0);
        setHasMore(offset + docs.length < (data.numFound || 0));
        setBooks(prev => (append ? [...prev, ...docs] : docs));
      } catch (err) {
        console.error(err);
        setError('Failed to fetch results. Try again.');
      } finally {
        setLoading(false);
      }
    },
    []
  );

  // run fresh search when query changes (reset page)
  useEffect(() => {
    setPage(1);
    searchBooks(query, 1, false);
  }, [query, searchBooks]);

  // load more handler
  const loadMore = async () => {
    const next = page + 1;
    setPage(next);
    await searchBooks(query, next, true);
  };

  return (
    <div className="container">
      <header>
        <h1>Book Finder</h1>
        <p className="subtitle">Search books by title using Open Library</p>
      </header>

      <SearchBar onSearch={setQuery} />

      <main>
        <div className="meta">
          {query && !loading && <div>Results for <strong>"{query}"</strong> — {totalResults} found</div>}
          {loading && <div>Loading...</div>}
        </div>

        {error && <div className="error">{error}</div>}

        <BookList books={books} />

        {!loading && books.length === 0 && query && <div className="empty">No results found.</div>}

        {hasMore && (
          <div className="load-more">
            <button onClick={loadMore}>Load more</button>
          </div>
        )}
      </main>

      <footer>
        <small>Data from Open Library • Built for Alex</small>
      </footer>
    </div>
  );
}
