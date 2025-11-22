import { Injectable, signal } from '@angular/core';
import { Product } from '../models/product.model';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private api = 'https://jsonplaceholder.typicode.com/posts';

  products = signal<Product[]>([]);

  constructor(private http: HttpClient) {}

  // Load products from API and map to Product model
  loadProducts() {
    return this.http.get<any[]>(this.api).pipe(
      tap(data =>
        this.products.set(
          data.map(p => ({
            id: p.id,
            name: p.title,
            price: 100,
            description: p.body
          }))
        )
      )
    );
  }


  addProduct(product: Product) {
    const newProduct = { ...product, id: Math.floor(Math.random() * 100000) };
    this.products.update(list => [...list, newProduct]);

    return this.http.post(this.api, { title: product.name, body: product.description });
  }

  updateProduct(product: Product) {
    this.products.update(list => list.map(p => (p.id === product.id ? product : p)));
    return this.http.put(`${this.api}/${product.id}`, { title: product.name, body: product.description });
  }

  deleteProduct(id: number) {
    this.products.update(list => list.filter(p => p.id !== id));
    return this.http.delete(`${this.api}/${id}`);
  }

  getProductById(id: number) {
    return this.products().find(p => p.id === id) || null;
  }
}
