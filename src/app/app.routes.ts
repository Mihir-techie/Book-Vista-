import { Routes } from '@angular/router';
import { BookCatalogComponent } from './components/book-catalog/book-catalog.component';
import { CartComponent } from './components/cart/cart.component';
import { LoginComponent } from './components/auth/login/login.component';
import { RegisterComponent } from './components/auth/register/register.component';
import { BookDetailsComponent } from './components/book-details/book-details';

export const routes: Routes = [
  { path: '', component: BookCatalogComponent },
  { path: 'book/:title', component: BookDetailsComponent },
  { path: 'cart', component: CartComponent },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: '**', redirectTo: '' }
];
