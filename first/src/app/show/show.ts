import { Component, ViewChild, Output, EventEmitter } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-show',
  imports: [CommonModule, FormsModule],
  templateUrl: './show.html',
  styleUrl: './show.css',
})
export class Show {
  constructor(private router: Router) { }
  @ViewChild('editCloseBtn') editCloseBtn: any;
  @ViewChild('addCloseBtn') addCloseBtn: any;

  @Output() updated = new EventEmitter();
  onSubmit(form: any) {
    if (form.invalid) {
      Object.values(form.controls).forEach((control: any) => {
        control.markAsTouched();
      });
      return;
    }

    let oldData = JSON.parse(localStorage.getItem('products') || '[]');
    oldData.push(form);
    localStorage.setItem('products', JSON.stringify(oldData));


    this.Products = [...oldData];


    this.addCloseBtn.nativeElement.click();


    form.resetForm();
  }


  deleteIndex: number | null = null;

  setDeleteIndex(index: number) {
    this.deleteIndex = index;
  }

  confirmDelete() {
    if (this.deleteIndex !== null) {
      // Delete from Products array
      this.Products.splice(this.deleteIndex, 1);

      // Update localStorage
      localStorage.setItem('products', JSON.stringify(this.Products));

      // Reset deleteIndex
      this.deleteIndex = null;

      // Optional: Refresh from localStorage (UI safe)
      const data = localStorage.getItem('products');
      this.Products = data ? JSON.parse(data) : [];
    }
  }

  formData = {
    title: '',
    location: '',
    price: '',
    description: ''
  };

  Products: any[] = [];
  editIndex: number = -1;
  ngOnInit() {
    this.Products = JSON.parse(localStorage.getItem('products') || '[]');

  }

  clearAll() {
    localStorage.removeItem('products');
    this.Products = [];
  }

  editProduct(item: any, index: number) {
    this.editIndex = index;
    this.formData = { ...item };
    localStorage.setItem("editIndex", index.toString());
    localStorage.setItem("editData", JSON.stringify(this.formData));
  }


  updateProduct() {
    let index = this.editIndex;

    if (index !== -1) {
      let allProducts = JSON.parse(localStorage.getItem("products") || "[]");

      allProducts[index] = this.formData;
      localStorage.setItem("products", JSON.stringify(allProducts));

      // Update UI instantly
      this.Products = [...allProducts];

      // Close modal
      this.editCloseBtn.nativeElement.click();
    }
  }
}