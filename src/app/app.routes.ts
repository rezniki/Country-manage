import { Routes } from '@angular/router';
import { CountriesListComponent } from './countries/countries-list/countries-list.component';
import { CountryFormComponent } from './countries/country-form/country-form.component';

export const routes: Routes = [
  { path: '', redirectTo: 'countries', pathMatch: 'full' },
  { path: 'countries', component: CountriesListComponent },
  { path: 'countries/new', component: CountryFormComponent },
  { path: 'countries/:id/edit', component: CountryFormComponent }
];

