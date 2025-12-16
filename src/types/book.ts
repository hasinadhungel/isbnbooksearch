export interface BookInfo {
  isbn: string;
  title: string;
  authors: string[];
  publisher: string;
  publishedDate: string;
  description: string;
  pageCount: number;
  categories: string[];
  thumbnail: string;
  language: string;
  previewLink?: string;
  infoLink?: string;
}

export interface ApiResponse {
  success: boolean;
  data?: BookInfo;
  error?: string;
  source?: string;
}



