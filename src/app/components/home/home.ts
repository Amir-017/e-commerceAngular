import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ProductService } from '../../services/product-service';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [CommonModule,RouterLink],
  templateUrl: './home.html',
  styleUrls: ['./home.css'],
})
export class Home implements OnInit {
  products: any[] = [];

  constructor(
    private productService: ProductService,
    private cd: ChangeDetectorRef,
    private router:Router
  ) {}

getdata(){
   this.productService.getproduct().subscribe((res) => {
      this.products = res;
      this.cd.detectChanges(); 
    });
}

  ngOnInit(): void {
this.getdata()
  }
  /////////////////////////////
  deleteProduct(id: number) {
    this.productService.deleteProductById(id).subscribe((res) => {
      console.log('deleted successfully');
     this.getdata()
    });
  }
  /////////////////////////////
  editProduct(prod: any) {
    this.router.navigate(['edite',prod._id],{state:{prod}})


  }
}
