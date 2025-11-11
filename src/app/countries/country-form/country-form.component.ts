import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { CountryService } from '../../services/country.service';

@Component({
  selector: 'app-country-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule
  ],
  templateUrl: './country-form.component.html',
  styleUrls: ['./country-form.component.scss']
})
export class CountryFormComponent implements OnInit {
  form!: FormGroup;
  id!: string | null;

  constructor(
    private fb: FormBuilder,
    private service: CountryService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      id: [null],
      name: ['', [Validators.required, Validators.maxLength(255)]]
  });

  this.id = this.route.snapshot.paramMap.get('id');

  if (this.id) {
    this.service.getCountry(this.id).subscribe({
      next: (country) => {
        if (country) this.form.patchValue(country);
      },
      error: (err) => console.error('Ошибка при загрузке страны:', err)
    });
  }
}

  save(): void {
    if (this.form.invalid) return;

    const value = this.form.value;
    const req = this.id
      ? this.service.updateCountry({ ...value, id: this.id })
      : this.service.addCountry({ name: value.name });

    req.subscribe({
      next: () => this.router.navigate(['/countries']),
      error: (err) => console.error('Ошибка при сохранении страны:', err)
  });
}

  cancel(): void {
    this.router.navigate(['/countries']);
  }
}
