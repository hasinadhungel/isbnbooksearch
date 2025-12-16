# 📚 BookLens - ISBN Book Search App

A beautiful, full-stack web application that allows users to search for book information using ISBN numbers. Built with Next.js for both frontend and backend, featuring a warm, bookstore-inspired design.

## Features
- ISBN Lookup : serach by isbn-10 or isbn-13
- Multiple Data Sources: Data from Google Books and Open Library APIs
- Error Handling: Helpful error messages


## 🚀 Live Demo

[View Live Demo](https://isbnbooksearch.vercel.app/) *(Add your deployment URL)*

## Tech Stack

### Frontend : Next.js 15, TypeScript, Tailwind CSS

### Backend : Next.js API Routes, Google Books API, Open Library API

## 📦 Installation

1. Clone the repository
   git clone git@github.com:hasinadhungel/isbnbooksearch.git
   cd icbn

2. Install dependencies
   npm install

3. Run the development server
   npm run dev

4. Open in browser
   Navigate to [http://localhost:3000](https://isbnbooksearch.vercel.app/)

##  Environment Variables
No environment variables are required for basic functionality. The app uses public APIs that don't require authentication.

Optional:
env
# Add Google Books API key for higher rate limits (optional)
GOOGLE_BOOKS_API_KEY=your_api_key_here


## 📁 Project Structure

```
src/
├── app/
│   ├── api/
│   │   └── isbn/
│   │       └── [isbn]/
│   │           └── route.ts    # ISBN lookup API endpoint
│   ├── globals.css             # Global styles & CSS variables
│   ├── layout.tsx              # Root layout with fonts
│   └── page.tsx                # Main page component
├── components/
│   ├── BookCard.tsx            # Book details display
│   ├── ErrorDisplay.tsx        # Error state component
│   ├── Footer.tsx              # Page footer
│   ├── Header.tsx              # App header with logo
│   ├── LoadingSkeleton.tsx     # Loading state
│   └── SearchBar.tsx           # ISBN input component
└── types/
    └── book.ts                 # TypeScript type definitions
```
Api Endpoint
### GET /api/isbn/[isbn]

Fetch book information by ISBN.

Parameters:
- isbn (string): ISBN-10 or ISBN-13

Response Example:

{
  "success": true,
  "data": {
    "isbn": "9780141439518",
    "title": "Pride and Prejudice",
    "authors": ["Jane Austen"],
    "publisher": "Penguin Classics",
    "publishedDate": "2003",
    "description": "...",
    "pageCount": 480,
    "categories": ["Fiction", "Classics"],
    "thumbnail": "https://...",
    "language": "en",
    "previewLink": "https://...",
    "infoLink": "https://..."
  },
  "source": "Google Books"
}


**Error Response:**
```json
{
  "success": false,
  "error": "Book not found. Please check the ISBN and try again."
}
```

## 🚢 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import the project in [Vercel](https://vercel.com)
3. Deploy with default settings

