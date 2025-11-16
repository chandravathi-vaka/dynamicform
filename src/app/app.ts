import { Component, effect, inject, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { finalize } from 'rxjs';
import { AppService } from './app.service';
import { DynamicForm } from './components/dynamic-form/dynamic-form';
import { IFormBtn, IFormData } from './models/form-data.model';

@Component({
  selector: 'app-root',
  imports: [DynamicForm, MatProgressSpinnerModule, MatButtonModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {

  private appService = inject(AppService);

  formData = signal<IFormData | null>(null);

  isLoading = signal(true);

  buttons = signal<IFormBtn[]>([
    { label: 'User Registration', path: './user-registration.json'},
    { label: 'Customer Satisfaction Survey', path: './survey-form.json' }
  ]);
  path = signal(this.buttons()[0].path);

  constructor() {
    effect(() => {
      this.appService.fetchData(this.path())
        .pipe(finalize(() => this.isLoading.set(false)))
        .subscribe(data => {
          this.formData.set(data);
        });
    });
  }

  formItemClickHandler(btn: IFormBtn) {
    this.path.set(btn.path);
    this.isLoading.set(true);
  }

}
