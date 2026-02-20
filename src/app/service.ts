import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Service {
  // כתובות ה-URL של הלמבדות שלך ב-us-east-1 [cite: 11, 15, 16]
  private queryUrl = 'https://xewbn2as7zh54rdvek4g75zsry0jlgqo.lambda-url.us-east-1.on.aws/';
  private getUrl = 'https://oqrswstxklkelqgf466jmczvuu0acxqe.lambda-url.us-east-1.on.aws/'; 

  constructor(private http: HttpClient) {}

  getProductsByCategory(categoryId: string): Observable<any[]> {
    return this.http.get<any[]>(`${this.queryUrl}?categoryID=${categoryId}`);
  }

  getProductDetails(categoryId: string, productId: string): Observable<any> {
    return this.http.get<any>(`${this.getUrl}?categoryID=${categoryId}&productID=${productId}`);
  }
}