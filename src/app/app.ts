import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Categories } from './categories/categories'
import { Product } from './product/product'


@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('my-product-catalog');
}
