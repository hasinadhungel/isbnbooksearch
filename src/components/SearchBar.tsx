'use client';

import { useState } from 'react';

interface SearchBarProps {
  onSearch: (isbn: string) => void;
  isLoading: boolean;
}

const sampleISBNs = [
  { isbn: '9780141439518', title: 'Pride and Prejudice' },
  { isbn: '9780061120084', title: 'To Kill a Mockingbird' },
  { isbn: '9780743273565', title: 'The Great Gatsby' },
  { isbn: '9780451524935', title: '1984' },
  { isbn: '9780140449136', title: 'Crime and Punishment' },
];

export default function SearchBar({ onSearch, isLoading }: SearchBarProps) {
  const [isbn, setIsbn] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isbn.trim() && !isLoading) {
      onSearch(isbn.trim());
    }
  };

  const handleSampleClick = (sampleIsbn: string) => {
    setIsbn(sampleIsbn);
    onSearch(sampleIsbn);
  };

  const formatISBN = (value: string) => {
    return value.replace(/[^0-9Xx]/g, '').toUpperCase();
  };

  return (
    <div className="w-full max-w-xl mx-auto">
      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="text"
          value={isbn}
          onChange={(e) => setIsbn(formatISBN(e.target.value))}
          placeholder="Enter ISBN (e.g., 9780141439518)"
          maxLength={13}
          className="flex-1 px-4 py-3 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border)] text-[var(--text-primary)] placeholder-[var(--text-muted)]"
          disabled={isLoading}
        />
        <button
          type="submit"
          disabled={!isbn.trim() || isLoading}
          className="px-6 py-3 rounded-lg bg-[var(--accent)] text-white font-medium hover:bg-[var(--accent-hover)] disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? 'Searching...' : 'Search'}
        </button>
      </form>

      <div className="mt-4 text-center">
        <p className="text-[var(--text-muted)] text-sm mb-2">Try a sample:</p>
        <div className="flex flex-wrap justify-center gap-2">
          {sampleISBNs.map((sample) => (
            <button
              key={sample.isbn}
              onClick={() => handleSampleClick(sample.isbn)}
              disabled={isLoading}
              className="px-3 py-1 text-sm rounded bg-[var(--bg-tertiary)] text-[var(--text-secondary)] hover:text-white disabled:opacity-50"
            >
              {sample.title}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
