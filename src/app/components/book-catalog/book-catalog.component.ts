import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { BookService } from '../../services/book.service';
import { CartService } from '../../services/cart.service';
import { BookCardComponent } from '../book-card/book-card.component';

@Component({
  selector: 'app-book-catalog',
  standalone: true,
  imports: [CommonModule, BookCardComponent],
  templateUrl: './book-catalog.component.html',
  styleUrl: './book-catalog.component.css'
})
export class BookCatalogComponent implements OnInit {
  books: any[] = [];
  loading = true;
  searchQuery = '';

  constructor(
    private bookService: BookService,
    private cartService: CartService,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      this.searchQuery = params['search'] || '';
      this.fetchBooks();
    });
  }

  fetchBooks() {
    this.loading = true;
    if (this.searchQuery) {
      this.bookService.searchBooks(this.searchQuery).subscribe({
        next: (data) => {
          this.books = data;
          this.loading = false;
        },
        error: (err) => {
          console.error('Error fetching books', err);
          this.loading = false;
        }
      });
    } else {
      this.bookService.getPopular().subscribe({
        next: (data) => {
          this.books = data;
          this.loading = false;
        },
        error: (err) => {
          console.error('Error fetching popular books from ML', err);
          // Fallback to normal books
          this.bookService.getBooks().subscribe({
            next: (fbData) => { this.books = fbData; this.loading = false; },
            error: () => { this.loading = false; }
          });
        }
      });
    }
  }

  addToCart(book: any) {
    this.cartService.addToCart(book);
  }
}
