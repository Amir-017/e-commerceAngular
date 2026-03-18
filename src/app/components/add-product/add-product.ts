import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ProductService } from '../../services/product-service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-add-product',
  imports: [ReactiveFormsModule,CommonModule],
  templateUrl: './add-product.html',
  styleUrls: ['./add-product.css'],
})
export class AddProduct {

  constructor(
    private productService: ProductService,
    private router: Router
  ) {}

  myForm = new FormGroup({
    name: new FormControl('', [
      Validators.required,
      Validators.minLength(3),
      Validators.maxLength(20),
    ]),
    price: new FormControl('', [
      Validators.required,
      Validators.min(1),
    ]),
    quantity: new FormControl('', [
      Validators.required,
      Validators.min(1),
    ]),
    inStock: new FormControl(true),
  });

  submit() {
    if (this.myForm.invalid) {
      console.log('Form invalid');
      return;
    }

    const data = this.myForm.value;


    this.productService.addProduct(data).subscribe({
      next: (res) => {


        // نرجع لصفحة المنتجات
        this.router.navigate(['/']);
      },
      error: (err) => {
        console.error('Error ', err);
      }
    });
  }
}
