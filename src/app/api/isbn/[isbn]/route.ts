import { NextRequest, NextResponse } from 'next/server';
import { BookInfo, ApiResponse } from '@/types/book';

// Fetch from Google Books API
async function fetchFromGoogleBooks(isbn: string): Promise<BookInfo | null> {
  try {
    const response = await fetch(
      `https://www.googleapis.com/books/v1/volumes?q=isbn:${isbn}`,
      { next: { revalidate: 3600 } }
    );
    
    if (!response.ok) return null;
    
    const data = await response.json();
    
    if (!data.items || data.items.length === 0) return null;
    
    const book = data.items[0].volumeInfo;
    
    return {
      isbn,
      title: book.title || 'Unknown Title',
      authors: book.authors || ['Unknown Author'],
      publisher: book.publisher || 'Unknown Publisher',
      publishedDate: book.publishedDate || 'Unknown',
      description: book.description || 'No description available.',
      pageCount: book.pageCount || 0,
      categories: book.categories || [],
      thumbnail: book.imageLinks?.thumbnail?.replace('http:', 'https:') || '',
      language: book.language || 'en',
      previewLink: book.previewLink,
      infoLink: book.infoLink,
    };
  } catch (error) {
    console.error('Google Books API error:', error);
    return null;
  }
}

// Fetch from Open Library API
async function fetchFromOpenLibrary(isbn: string): Promise<BookInfo | null> {
  try {
    const response = await fetch(
      `https://openlibrary.org/api/books?bibkeys=ISBN:${isbn}&format=json&jscmd=data`,
      { next: { revalidate: 3600 } }
    );
    
    if (!response.ok) return null;
    
    const data = await response.json();
    const bookKey = `ISBN:${isbn}`;
    
    if (!data[bookKey]) return null;
    
    const book = data[bookKey];
    
    return {
      isbn,
      title: book.title || 'Unknown Title',
      authors: book.authors?.map((a: { name: string }) => a.name) || ['Unknown Author'],
      publisher: book.publishers?.[0]?.name || 'Unknown Publisher',
      publishedDate: book.publish_date || 'Unknown',
      description: book.notes || book.excerpts?.[0]?.text || 'No description available.',
      pageCount: book.number_of_pages || 0,
      categories: book.subjects?.map((s: { name: string }) => s.name).slice(0, 5) || [],
      thumbnail: book.cover?.large || book.cover?.medium || book.cover?.small || '',
      language: 'en',
      previewLink: book.url,
      infoLink: book.url,
    };
  } catch (error) {
    console.error('Open Library API error:', error);
    return null;
  }
}

// Validate ISBN format (ISBN-10 or ISBN-13)
function isValidISBN(isbn: string): boolean {
  const cleanISBN = isbn.replace(/[-\s]/g, '');
  
  // ISBN-10: 10 digits, last can be X
  const isbn10Regex = /^(\d{9}[\dX])$/i;
  // ISBN-13: 13 digits
  const isbn13Regex = /^\d{13}$/;
  
  return isbn10Regex.test(cleanISBN) || isbn13Regex.test(cleanISBN);
}

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ isbn: string }> }
): Promise<NextResponse<ApiResponse>> {
  const { isbn } = await params;
  const cleanISBN = isbn.replace(/[-\s]/g, '');
  
  // Validate ISBN
  if (!isValidISBN(cleanISBN)) {
    return NextResponse.json(
      {
        success: false,
        error: 'Invalid ISBN format. Please enter a valid ISBN-10 or ISBN-13.',
      },
      { status: 400 }
    );
  }
  
  // Try Google Books first
  let bookInfo = await fetchFromGoogleBooks(cleanISBN);
  let source = 'Google Books';
  
  // Fall back to Open Library if Google Books fails
  if (!bookInfo) {
    bookInfo = await fetchFromOpenLibrary(cleanISBN);
    source = 'Open Library';
  }
  
  if (!bookInfo) {
    return NextResponse.json(
      {
        success: false,
        error: 'Book not found. Please check the ISBN and try again.',
      },
      { status: 404 }
    );
  }
  
  return NextResponse.json({
    success: true,
    data: bookInfo,
    source,
  });
}



