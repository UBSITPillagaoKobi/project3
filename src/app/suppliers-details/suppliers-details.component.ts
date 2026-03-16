import { Component } from '@angular/core';
import { Supplier } from '../models/supplier.interface';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { SupplierService } from '../services/supplier.service';

@Component({
  selector: 'app-suppliers-details',
  imports: [CommonModule,FormsModule],
  standalone: true,
  templateUrl: './suppliers-details.component.html',
  styleUrl: './suppliers-details.component.css'
})

export class SuppliersDetailsComponent {
  supplier!: Supplier;

  constructor(
    private route: ActivatedRoute,
    private supplierService: SupplierService
  ){}

  ngOnInit() {
    this.route.params.subscribe(params => {
      const id = Number(params['id']);
      this.supplier = this.supplierService.getSupplierById(id)!;
    });
  }

  saveChanges() {
    console.log("Saved");
  }

  goBack() {
    window.history.back();
  }
  

}
