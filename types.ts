export interface Product {
  id: string;
  title: string;
  price: number;
  rating: number;
  reviews: number;
  image: string;
  category: string;
  affiliateLink: string;
  description?: string; // Can be AI generated
}

export interface Category {
  id: string;
  name: string;
  searchTerm: string; // Used to simulate Amazon search
  subtitles: string[]; // Specific sub-items mentioned in prompt
}

export interface SearchResult {
  query: string;
  products: Product[];
}