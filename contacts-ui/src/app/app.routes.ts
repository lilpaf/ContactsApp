import { Routes } from '@angular/router';
import { ContactListComponent } from './components/contacts-list/contacts-list.component';

export const routes: Routes = [
  { path: '', component: ContactListComponent },
  { path: '**', redirectTo: '' },
];
