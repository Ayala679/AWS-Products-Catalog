import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { Router, RouterModule, ActivatedRoute } from '@angular/router';
import { Service } from '../service';

@Component({
  selector: 'app-categories',
  standalone: true,
  imports: [CommonModule, HttpClientModule, RouterModule],
  templateUrl: './categories.html',
  styleUrl: './categories.scss'
})
export class Categories implements OnInit {
  categories = [
    { id: 'kitchen' },
    { id: 'home' },
    { id: 'gadget' }
  ];

  products: any[] = [];
  isLoading = false;

  constructor(
    private dataService: Service, 
    private router: Router,
    private route: ActivatedRoute // הוספנו כדי לקרוא את ה-ID מה-URL
  ) { }

  ngOnInit() {
    // מאזין לשינויים בנתיב - אם ה-ID משתנה ב-URL, נטען מוצרים
    this.route.params.subscribe(params => {
      const categoryId = params['id'];
      if (categoryId) {
        this.loadProducts(categoryId);
      }
    });
  }

  // פונקציית הלחיצה - עכשיו היא רק משנה את הנתיב למעלה
  onCategoryClick(categoryId: string) {
    this.router.navigate(['/category', categoryId]);
  }

  // הפונקציה שבאמת ניגשת לשרת
  loadProducts(categoryId: string) {
    this.isLoading = true;
    this.products = []; // ניקוי רשימה קודמת בזמן טעינה
    this.dataService.getProductsByCategory(categoryId).subscribe({
      next: (data) => {
        this.products = data;
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
        console.error("שגיאה בטעינת מוצרים");
      }
    });
  }

  goToProduct(prod: any) {
    this.router.navigate(['/product'], {
      queryParams: { categoryID: prod.categoryID, productID: prod.productID }
    });
  }
}