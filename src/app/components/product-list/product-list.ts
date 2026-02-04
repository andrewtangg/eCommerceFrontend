import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router'; // 1. Import this!
import { Product } from '../../services/product';
import { Product as IProduct } from '../../models/product';

@Component({
selector: 'app-product-list',
standalone: true,
imports: [CommonModule, RouterLink],
templateUrl: './product-list.html',
styleUrl: './product-list.scss'
})
export class ProductList implements OnInit {
products: any[] = [];

constructor(private productService: Product) {}

  ngOnInit(): void {
    this.productService.getProducts().subscribe(data => {
      this.products = data;
    });
  }
}
