
import * as fs from 'fs';
import * as path from 'path';

export interface Product {
  title: string;
  category: string;
  inStock: boolean;
  startsOrRating: string;
  price: string;
}

export const storedProducts: Product[] = [];

export function addProductToStorage(product: Product) {
  storedProducts.push(product);
}

export function saveProductsToFile() {
  const filePath = path.join(__dirname, 'products.json');
  fs.writeFileSync(filePath, JSON.stringify(storedProducts, null, 2), 'utf-8');
}
