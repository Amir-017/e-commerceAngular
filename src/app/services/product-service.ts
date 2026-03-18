import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  constructor(private http: HttpClient) {}

  getproduct(): Observable<any> {
    return this.http.get('http://localhost:2000/products/');
  }

getproductId(id:number):Observable<any>{
  return this.http.get(`http://localhost:2000/products/${id}`)
}


deleteProductById(id:number):Observable<any>{
  return this.http.delete(`http://localhost:2000/products/${id}`)
}

updateProduct(id: number, data: any): Observable<any> {
  return this.http.put(`http://localhost:2000/products/${id}`, data);
}

addProduct(data: any) {
  return this.http.post('http://localhost:2000/products/', data);
}
}
