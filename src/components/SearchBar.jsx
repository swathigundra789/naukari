
import React, { useState, useEffect, useRef } from 'react';

/*
Props:
  onSearch(string) - called when user types new query (debounced)
*/

export default function SearchBar({ onSearch }) {
  const [value, setValue] = useState('');
  const timer = useRef(null);

  // debounce input: 500ms
  useEffect(() => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      onSearch(value.trim());
    }, 500);
    return () => clearTimeout(timer.current);
  }, [value, onSearch]);

  return (
    <div className="searchbar">
      <input
        placeholder="Search books by title... e.g. Pride and Prejudice"
        value={value}
        onChange={e => setValue(e.target.value)}
        aria-label="Search books by title"
      />
      <button onClick={() => onSearch(value.trim())}>Search</button>
    </div>
  );
}
