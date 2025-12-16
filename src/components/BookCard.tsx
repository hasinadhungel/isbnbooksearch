'use client';

import { BookInfo } from '@/types/book';
import Image from 'next/image';

interface BookCardProps {
  book: BookInfo;
  source: string;
}

export default function BookCard({ book, source }: BookCardProps) {
  return (
    <div className="w-full max-w-3xl mx-auto bg-[var(--bg-secondary)] rounded-lg border border-[var(--border)] overflow-hidden">
      <div className="p-6">
        <div className="flex flex-col md:flex-row gap-6">
          {/* Book Cover */}
          <div className="flex-shrink-0 mx-auto md:mx-0">
            {book.thumbnail ? (
              <div className="relative w-40 h-56 rounded overflow-hidden">
                <Image
                  src={book.thumbnail}
                  alt={book.title}
                  fill
                  className="object-cover"
                  sizes="160px"
                />
              </div>
            ) : (
              <div className="w-40 h-56 rounded bg-[var(--bg-tertiary)] flex items-center justify-center">
                <span className="text-[var(--text-muted)] text-sm">No Cover</span>
              </div>
            )}
          </div>

          {/* Book Details */}
          <div className="flex-1">
            <h2 className="text-2xl font-bold mb-1">{book.title}</h2>
            <p className="text-[var(--accent)] mb-4">by {book.authors.join(', ')}</p>

            <div className="grid grid-cols-2 gap-3 text-sm mb-4">
              <div>
                <span className="text-[var(--text-muted)]">Publisher:</span>
                <p>{book.publisher}</p>
              </div>
              <div>
                <span className="text-[var(--text-muted)]">Published:</span>
                <p>{book.publishedDate}</p>
              </div>
              <div>
                <span className="text-[var(--text-muted)]">Pages:</span>
                <p>{book.pageCount || 'N/A'}</p>
              </div>
              <div>
                <span className="text-[var(--text-muted)]">Language:</span>
                <p>{book.language.toUpperCase()}</p>
              </div>
            </div>

            <p className="text-sm text-[var(--text-secondary)] mb-4">
              <span className="text-[var(--text-muted)]">ISBN:</span> {book.isbn}
            </p>

            {book.categories.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-4">
                {book.categories.slice(0, 3).map((category) => (
                  <span
                    key={category}
                    className="px-2 py-1 text-xs rounded bg-[var(--bg-tertiary)] text-[var(--text-secondary)]"
                  >
                    {category}
                  </span>
                ))}
              </div>
            )}

            <div className="flex gap-3">
              {book.previewLink && (
                <a
                  href={book.previewLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded bg-[var(--accent)] text-white text-sm hover:bg-[var(--accent-hover)]"
                >
                  Preview
                </a>
              )}
              {book.infoLink && (
                <a
                  href={book.infoLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded bg-[var(--bg-tertiary)] text-[var(--text-secondary)] text-sm hover:text-white"
                >
                  More Info
                </a>
              )}
            </div>
          </div>
        </div>

        {book.description && book.description !== 'No description available.' && (
          <div className="mt-6 pt-6 border-t border-[var(--border)]">
            <h3 className="font-semibold mb-2">Description</h3>
            <p className="text-[var(--text-secondary)] text-sm leading-relaxed">
              {book.description}
            </p>
          </div>
        )}

        <div className="mt-4 pt-4 border-t border-[var(--border)] text-xs text-[var(--text-muted)]">
          Source: {source}
        </div>
      </div>
    </div>
  );
}
