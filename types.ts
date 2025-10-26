
export type Language = 'en' | 'fr' | 'ar';
export type Direction = 'ltr' | 'rtl';
export type Page = 'home' | 'about' | 'collections' | 'shop' | 'contact';

export interface Project {
  id: number;
  image: string;
  titleKey: string;
  categoryKey: string;
}

export interface Product {
  id: number;
  image: string;
  nameKey: string;
  price: number;
  salePrice?: number;
}
