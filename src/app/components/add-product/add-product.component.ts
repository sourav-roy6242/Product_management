import { Component } from '@angular/core';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-product',
  templateUrl: './add-product.component.html',
  styleUrls: ['./add-product.component.css']
})
export class AddProductComponent {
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

  addProduct(): void {
    if (!this.validateForm()) return;
    
    this.productService.addProduct(this.product);
    this.router.navigate(['/dashboard']); 
  }
}