import { Injectable } from '@angular/core';
import { Supplier } from '../models/supplier.interface';

@Injectable({
  providedIn: 'root'
})
export class SupplierService {

   private suppliers: Supplier[] = [
    { id: 1, supplierName: 'TechSource Inc', location: 'Manila', email: 'tech@source.com', contactPerson: 'Juan Dela Cruz', phone: '09123456781', productsSupplied: ['Laptops','Monitors'] },
    { id: 2, supplierName: 'OfficePro', location: 'Quezon City', email: 'office@pro.com', contactPerson: 'Maria Santos', phone: '09123456782', productsSupplied: ['Printers','Paper'] },
    { id: 3, supplierName: 'Global Parts', location: 'Cebu', email: 'global@parts.com', contactPerson: 'Pedro Cruz', phone: '09123456783', productsSupplied: ['Computer Parts'] },
    { id: 4, supplierName: 'NetSupply', location: 'Davao', email: 'net@supply.com', contactPerson: 'Ana Lopez', phone: '09123456784', productsSupplied: ['Routers','Switches'] },
    { id: 5, supplierName: 'DigitalHub', location: 'Makati', email: 'digital@hub.com', contactPerson: 'Carlos Reyes', phone: '09123456785', productsSupplied: ['Tablets','Phones'] },
    { id: 6, supplierName: 'SmartTech', location: 'Pasig', email: 'smart@tech.com', contactPerson: 'Elena Torres', phone: '09123456786', productsSupplied: ['Smart Devices'] },
    { id: 7, supplierName: 'PrintWorld', location: 'Taguig', email: 'print@world.com', contactPerson: 'Jose Garcia', phone: '09123456787', productsSupplied: ['Printers','Ink'] },
    { id: 8, supplierName: 'CompStore', location: 'Laguna', email: 'comp@store.com', contactPerson: 'Luis Mendoza', phone: '09123456788', productsSupplied: ['Desktops'] },
    { id: 9, supplierName: 'TechMart', location: 'Batangas', email: 'tech@mart.com', contactPerson: 'Rosa Flores', phone: '09123456789', productsSupplied: ['Accessories'] },
    { id: 10, supplierName: 'SupplyHub', location: 'Bulacan', email: 'supply@hub.com', contactPerson: 'Mark Diaz', phone: '09123456780', productsSupplied: ['Office Supplies'] }
  ];
  private nextId: number = 11;
   getSuppliers(): Supplier[] {
    return this.suppliers;
  }

  getSupplierById(id: number): Supplier | undefined {
    return this.suppliers.find(s => s.id === id);
  }

  updateSupplier(updatedSupplier: Supplier) {
    const index = this.suppliers.findIndex(s => s.id === updatedSupplier.id);
    if (index !== -1) {
      this.suppliers[index] = updatedSupplier;
    }
  }
createSupplier(supplierData: Omit<Supplier, 'id'>): Supplier {

  const newSupplier: Supplier = {
    id: this.nextId++,
    ...supplierData
  };

  this.suppliers.push(newSupplier);
  return newSupplier;
}
  constructor() { }
}
