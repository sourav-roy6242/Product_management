import { Injectable } from '@angular/core';
import { Product } from '../models/product.model';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private registeredProducts: Product[] = [
    { id: 1, name: 'Laptop', price: 999.99 },      // Removed description
    { id: 2, name: 'Smartphone', price: 699.99 },
    { id: 3, name: 'Headphones', price: 199.99 },
  ];

  private unregisteredProducts: Product[] = [];

  getProducts(): Product[] {
    return this.registeredProducts;
  }

  addProduct(product: Product): void {
    if (product.name && product.price > 0) {
      product.id = this.registeredProducts.length + this.unregisteredProducts.length + 1;
      this.unregisteredProducts.push(product);
      alert('Product added (pending registration)');
    }
  }

  registerProduct(product: Product): void {
    if (product.name && product.price > 0) {
      const index = this.unregisteredProducts.findIndex(p => p.id === product.id);
      if (index !== -1) {
        this.registeredProducts.push(this.unregisteredProducts[index]);
        this.unregisteredProducts.splice(index, 1);
        alert('Product registered! Now visible in list.');
      }
    }
  }
}