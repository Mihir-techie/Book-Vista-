import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { BookService } from '../../services/book.service';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-book-details',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './book-details.html',
  styleUrl: './book-details.css'
})
export class BookDetailsComponent implements OnInit {
  bookTitle: string = '';
  bookDetails: any = null;
  recommendations: any[] = [];
  loading = true;
  loadingRecs = true;

  constructor(
    private route: ActivatedRoute,
    private bookService: BookService,
    private cartService: CartService
  ) {}

  ngOnInit() {
    this.route.params.subscribe(params => {
      this.bookTitle = params['title'];
      this.fetchData();
    });
  }

  fetchData() {
    this.loading = true;
    this.loadingRecs = true;
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Try finding the exact book details from our database or ML API endpoint
    // First, let's search our DB to try and get price/category
    this.bookService.searchBooks(this.bookTitle).subscribe({
      next: (res) => {
        if (res && res.length > 0) {
          // Find the closest match
          this.bookDetails = res.find((b: any) => b.title.toLowerCase() === this.bookTitle.toLowerCase()) || res[0];
        } else {
          // If not in DB, create a placeholder from the title
          this.bookDetails = {
            title: this.bookTitle,
            author: 'Unknown Author',
            price: 19.99,
            coverImage: 'https://via.placeholder.com/400x600?text=' + encodeURIComponent(this.bookTitle)
          };
        }
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });

    // Fetch Machine Learning Recommendations
    this.bookService.getRecommendations(this.bookTitle).subscribe({
      next: (res) => {
        this.recommendations = res;
        this.loadingRecs = false;
      },
      error: (err) => {
        console.error('Error fetching ML recommendations:', err);
        this.loadingRecs = false;
        // Optionally fallback or stay empty
      }
    });
  }

  addToCart() {
    if (this.bookDetails) {
      // In case price isn't set for ML generated books
      const cartItem = {
        ...this.bookDetails,
        price: this.bookDetails.price || 15.99
      };
      this.cartService.addToCart(cartItem);
    }
  }

  addRecToCart(rec: any) {
    const item = {
      title: rec.title,
      author: rec.author,
      coverImage: rec.image,
      price: 15.99 // ML recommendations don't have price, assigning default
    };
    this.cartService.addToCart(item);
  }
}
