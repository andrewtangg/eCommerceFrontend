import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { Product as IProduct } from '../models/product'; // Assuming we rename the interface file to avoid collision

@Injectable({
providedIn: 'root'
})
export class Product { // Removed "Service" suffix
private apiUrl = '/api/products';

constructor(private http: HttpClient) { }

  getProducts(): Observable<IProduct[]> {
    const mockProducts: IProduct[] = [
      { id: 1, name: 'Eco-Friendly Watch', price: 199.99, description: 'Sustainable wood design.', imageUrl: 'https://picsum.photos/200', category: 'Accessories', inventoryQuantity: 1},
      { id: 2, name: 'Smart Headphones', price: 299.00, description: 'Noise cancelling tech.', imageUrl: 'https://picsum.photos/201', category: 'Electronics', inventoryQuantity: 2 }
    ];

    return of(mockProducts);
  }
}
