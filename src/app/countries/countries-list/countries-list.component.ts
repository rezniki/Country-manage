import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { CountryService } from '../../services/country.service';

@Component({
  selector: 'app-countries-list',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule
  ],
  templateUrl: './countries-list.component.html',
  styleUrls: ['./countries-list.component.scss']
})
export class CountriesListComponent {
  countries: any[] = [];

  constructor(
    private service: CountryService,
    public router: Router
  ) {
    this.loadCountries();
  }

  loadCountries() {
    this.service.getCountries().subscribe((data) => {
    console.log('Данные стран:', data);
    this.countries = data;
  });
  }

  add() {
    this.router.navigate(['/countries/new']);
  }

  edit(id: string) {
    if (!id) {
      console.error('Ошибка: страна не имеет ID', id);
      return;
    }
    this.router.navigate(['/countries', id, 'edit']);
  }

  delete(id: string) {
    if (!id) {
      console.error('Ошибка: страна не имеет ID', id);
      return;
    }

    if (confirm('Удалить страну?')) {
      this.service.deleteCountry(id).subscribe(() => this.loadCountries());
    }
  }
}
