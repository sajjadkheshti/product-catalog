import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ProductService } from '../../../services/product.service';
import { Router, ActivatedRoute } from '@angular/router';
import { Product } from '../../../models/product.model';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './product-form.component.html'
})
export class ProductFormComponent implements OnInit {

  form = this.fb.group({
    name: ['', Validators.required],
    price: [0, Validators.required],
    description: ['', Validators.required]
  });

  isEdit = false;
  productId?: number;

  constructor(
    private fb: FormBuilder,
    private productService: ProductService,
    public router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.productId = +id;
      this.isEdit = true;
      const product = this.productService.getProductById(this.productId);
      if (product) this.form.patchValue(product);
    }
  }

  submit() {
    if (this.form.invalid) return;

    const product: Product = {
      id: this.productId,
      name: this.form.value.name!,
      price: this.form.value.price!,
      description: this.form.value.description!
    };

    if (this.isEdit) {
      this.productService.updateProduct(product).subscribe(() => {
        this.router.navigate(['/']);
      });
    } else {
      this.productService.addProduct(product).subscribe(() => {
        this.router.navigate(['/']);
      });
    }
  }
}
