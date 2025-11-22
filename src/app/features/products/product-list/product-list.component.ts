import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../../services/product.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-list.component.html'
})
export class ProductListComponent implements OnInit {
  products = this.productService.products;

  constructor(private productService: ProductService, private router: Router) {}

  ngOnInit() {
    this.productService.loadProducts().subscribe();
  }

  delete(id: number) {
    this.productService.deleteProduct(id).subscribe();
  }

  edit(id: number) {
    this.router.navigate(['/edit', id]);
  }

  goAdd() {
    this.router.navigate(['/add']);
  }
}
