import { Routes } from '@angular/router';
import { AboutsComponent } from './abouts/abouts.component';
import { HomeComponent } from './home/home.component';
import { SuppliersDetailsComponent } from './suppliers-details/suppliers-details.component';
import { SuppliersListComponent } from './suppliers-list/suppliers-list.component';

export const routes: Routes = [
    {
        path: '', component: HomeComponent
    },
    {
        path: 'abouts', component: AboutsComponent
    },
    { 
        path: 'suppliers', component: SuppliersListComponent 
    },

    { 
        path: 'suppliers/:id', component: SuppliersDetailsComponent 
    },

    { 
        path: '', redirectTo: '/suppliers', pathMatch: 'full' 
    },

    { 
        path: 'suppliers', component: SuppliersListComponent 
    }
];
