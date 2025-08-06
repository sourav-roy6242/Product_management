import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-product-dashboard',
  templateUrl: './product-dashboard.component.html',
  styleUrls: ['./product-dashboard.component.css']
})
export class ProductDashboardComponent {
  constructor(private authService: AuthService, public router: Router) {}

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/']);
  }
}