import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ProductsWithApi } from '../../services/products-with-api';
import { CategoryService } from '../../services/category-service';
import { Icatogeries } from '../../models/icatogeries';

@Component({
  selector: 'app-insert-product',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './insert-product.html',
  styleUrl: './insert-product.css',
})
export class InsertProduct implements OnInit {

productForm!: FormGroup;
  categories: Icatogeries[] = [];
  isSubmitting: boolean = false;

  constructor(
    private fb: FormBuilder,
    private productService: ProductsWithApi,
    private categoryService: CategoryService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.loadCategories();
  }

  initForm(): void {
    this.productForm = this.fb.group({
      productName: ['', [Validators.required, Validators.minLength(3)]],
      productPrice: ['', [Validators.required, Validators.min(1)]],
      productQuantity: ['', [Validators.required, Validators.min(1)]],
      productImgUrl: ['', [Validators.required]],
      productDescription: ['', [Validators.required, Validators.minLength(10)]],
      categoryId: ['', [Validators.required]]
    });
  }

  loadCategories(): void {
    this.categoryService.getAllCategories().subscribe({
      next: (data) => {
        console.log("CATEGORIES FROM API:", data);
        this.categories = data;
      },
      error: (err) => {
        console.error('Error loading categories:', err);
      }
    });
  }

  get formControls() {
    return this.productForm.controls;
  }

  onSubmit(): void {
    if (this.productForm.valid) {
      this.isSubmitting = true;
      const productData = this.productForm.value;

      this.productService.addProduct(productData).subscribe({
        next: (response) => {
          console.log('Product added successfully:', response);
          this.router.navigate(['/products']);
        },
        error: (err) => {
          console.error('Error adding product:', err);
          this.isSubmitting = false;
        }
      });
    } else {
      Object.keys(this.productForm.controls).forEach(key => {
        this.productForm.controls[key].markAsTouched();
      });
    }
  }

  onCancel(): void {
    this.router.navigate(['/products']);
  }
}
