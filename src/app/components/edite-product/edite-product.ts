import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from '../../services/product-service';
import { FormControl, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-edite-product',
  imports: [ReactiveFormsModule,CommonModule],
  templateUrl: './edite-product.html',
  styleUrls: ['./edite-product.css'],
})
export class EditeProduct implements OnInit {
  product!: any;
  productId!: number;

  constructor(
    private router: ActivatedRoute,
    private productService: ProductService,
    private cd: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    const id = this.router.snapshot.paramMap.get('id');
    this.productId = Number(id);

    this.product = history.state.prod || {};

    this.myForm.patchValue({
      name: this.product.name || '',
      price: this.product.price || '',
      quantity: this.product.quantity || '',
    });

    console.log('Initial product:', this.product);
  }

  myForm = new FormGroup({
    name: new FormControl('', [
      Validators.minLength(3),
      Validators.maxLength(20),
      Validators.required,
    ]),
    price: new FormControl('', [Validators.min(10), Validators.required]),
    quantity: new FormControl('', [
      Validators.minLength(3),
      Validators.maxLength(20),
      Validators.required,
    ]),
  });

  submit() {
    if (this.myForm.invalid) {
      console.log('Form is invalid');
      return;
    }

    const updatedData = this.myForm.value;
    console.log('Sending data:', updatedData);

    this.productService.updateProduct(this.productId, updatedData).subscribe(
      (res) => {
        console.log('Product updated successfully', res);
      },
      (err) => {
        console.error('Error updating product', err);
      }
    );
  }
}
