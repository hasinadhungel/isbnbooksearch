'use client';

import { useState, useCallback } from 'react';
import Header from '@/components/Header';
import SearchBar from '@/components/SearchBar';
import BookCard from '@/components/BookCard';
import LoadingSkeleton from '@/components/LoadingSkeleton';
import ErrorDisplay from '@/components/ErrorDisplay';
import { BookInfo, ApiResponse } from '@/types/book';

export default function Home() {
  const [isLoading, setIsLoading] = useState(false);
  const [book, setBook] = useState<BookInfo | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [source, setSource] = useState<string>('');
  const [lastSearchedISBN, setLastSearchedISBN] = useState<string>('');

  const searchBook = useCallback(async (isbn: string) => {
    setIsLoading(true);
    setError(null);
    setBook(null);
    setLastSearchedISBN(isbn);

    try {
      const response = await fetch(`/api/isbn/${encodeURIComponent(isbn)}`);
      const data: ApiResponse = await response.json();

      if (data.success && data.data) {
        setBook(data.data);
        setSource(data.source || 'Unknown');
      } else {
        setError(data.error || 'An unexpected error occurred');
      }
    } catch {
      setError('Failed to connect to the server. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleRetry = useCallback(() => {
    if (lastSearchedISBN) {
      searchBook(lastSearchedISBN);
    }
  }, [lastSearchedISBN, searchBook]);

  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-1 px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <Header />
          <SearchBar onSearch={searchBook} isLoading={isLoading} />

          <div className="mt-8">
            {isLoading && <LoadingSkeleton />}
            {!isLoading && error && <ErrorDisplay message={error} onRetry={handleRetry} />}
            {!isLoading && !error && book && <BookCard book={book} source={source} />}
            {/* {!isLoading && !error && !book && (
              <p className="text-center text-[var(--text-muted)] py-12">
                Enter an ISBN above to search for a book
              </p>
            )} */}
          </div>
        </div>
      </main>
    </div>
  );
}
