import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css'
})
export class CartComponent implements OnInit {
  cartItems: any[] = [];
  total = 0;
  user: any = null;
  processing = false;
  successMessage = '';
  errorMessage = '';

  constructor(
    private cartService: CartService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit() {
    this.cartService.cart$.subscribe(items => {
      this.cartItems = items;
      this.calculateTotal();
    });

    this.authService.user$.subscribe(user => {
      this.user = user;
    });
  }

  calculateTotal() {
    this.total = this.cartItems.reduce((acc, item) => acc + item.price, 0);
  }

  removeItem(index: number) {
    this.cartService.removeFromCart(index);
  }

  clearCart() {
    this.cartService.clearCart();
  }

  checkout() {
    if (!this.user) {
      this.router.navigate(['/login'], { queryParams: { returnUrl: '/cart' } });
      return;
    }

    if (this.cartItems.length === 0) return;

    this.processing = true;
    this.successMessage = '';
    this.errorMessage = '';

    this.cartService.checkout(this.user).subscribe({
      next: (res) => {
        this.processing = false;
        this.successMessage = 'Checkout successful! A notification email has been sent to your registered address.';
      },
      error: (err) => {
        this.processing = false;
        this.errorMessage = err.error?.message || 'Error occurred during checkout.';
      }
    });
  }
}
