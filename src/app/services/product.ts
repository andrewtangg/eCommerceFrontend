import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { Product as IProduct } from '../models/product'; // Assuming we rename the interface file to avoid collision

@Injectable({
providedIn: 'root'
})
export class Product { // Removed "Service" suffix
private apiUrl = '/api/products';
mockProducts: IProduct[] = [
  { id: 1, name: 'Eco-Friendly Watch', price: 199.99, description: 'Sustainable wood design.', imageUrl: 'https://picsum.photos/200', category: 'Accessories', inventoryQuantity: 1},
  { id: 2, name: 'Smart Headphones', price: 299.00, description: 'Noise cancelling tech.', imageUrl: 'https://picsum.photos/201', category: 'Electronics', inventoryQuantity: 2 }
];
constructor(private http: HttpClient) { }

  getProducts(): Observable<IProduct[]> {
    return of(this.mockProducts);
  }

  // Add this method inside your Product class
  getProductById(id: number): Observable<IProduct | undefined> {
    // For now, fetching from our mock data
    return of(this.mockProducts.find(p => p.id === id));
  }
}
