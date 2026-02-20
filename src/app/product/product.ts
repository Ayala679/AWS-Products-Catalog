import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { RouterModule } from '@angular/router';
import { Service } from '../service';


@Component({
  selector: 'app-product',
  standalone: true,
  imports: [CommonModule, HttpClientModule, RouterModule],
  templateUrl: './product.html',
  styleUrl: './product.scss'
})
export class Product implements OnInit {
  product: any;
  isLoading = true;
  constructor(
    private route: ActivatedRoute,
    private service: Service
  ) { }

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      const catId = params['categoryID'];
      const prodId = params['productID'];

      if (catId && prodId) {
        this.service.getProductDetails(catId, prodId).subscribe({
          next: (data) => {
            this.product = data;
            console.log(this.product);
            
            this.isLoading = false;
          },
          error: () => this.isLoading = false
        });
      }
    });
  }


}