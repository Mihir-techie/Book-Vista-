import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, throwError } from 'rxjs';
import { tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private apiUrl = 'http://localhost:5000/api/cart';
  private cartItems: any[] = [];
  private cartSubject = new BehaviorSubject<any[]>([]);
  public cart$ = this.cartSubject.asObservable();

  constructor(private http: HttpClient) {
    const storedCart = localStorage.getItem('bookvista_cart');
    if (storedCart) {
      this.cartItems = JSON.parse(storedCart);
      this.cartSubject.next(this.cartItems);
    }
  }

  addToCart(book: any) {
    this.cartItems.push(book);
    this.updateCart();
  }

  removeFromCart(index: number) {
    this.cartItems.splice(index, 1);
    this.updateCart();
  }

  clearCart() {
    this.cartItems = [];
    this.updateCart();
  }

  private updateCart() {
    localStorage.setItem('bookvista_cart', JSON.stringify(this.cartItems));
    this.cartSubject.next(this.cartItems);
  }

  checkout(user: any): Observable<any> {
    if (!user) {
      return throwError(() => new Error('User must be logged in to checkout.'));
    }
    return this.http.post(`${this.apiUrl}/checkout`, {
      user,
      cartItems: this.cartItems
    }).pipe(
      tap(() => {
        this.clearCart();
      })
    );
  }
}
