import { Component } from '@angular/core';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register-product',
  templateUrl: './register-product.component.html',
  styleUrls: ['./register-product.component.css']
})
export class RegisterProductComponent {
  product: Product = {
    id: 0,
    name: '',
    price: 0
  };
  nameError: string = '';
  priceError: string = '';

  constructor(private productService: ProductService, public router: Router) {}

  validateForm(): boolean {
    let isValid = true;
    
    if (!this.product.name.trim()) {
      this.nameError = 'Product name is required';
      isValid = false;
    } else {
      this.nameError = '';
    }

    if (isNaN(this.product.price) || this.product.price <= 0) {
      this.priceError = 'Price must be a positive number';
      isValid = false;
    } else {
      this.priceError = '';
    }

    return isValid;
  }

  registerProduct(): void {
    if (!this.validateForm()) return;
    
    this.productService.registerProduct(this.product);
    this.router.navigate(['/product-list']); 
  }
}