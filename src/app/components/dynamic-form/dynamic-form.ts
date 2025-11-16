import { Component, computed, inject, input, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, ValidatorFn, Validators } from '@angular/forms';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatToolbarModule } from '@angular/material/toolbar';
import { IFormData, IFormField } from '../../models/form-data.model';
import { DynamicField } from '../dynamic-field/dynamic-field';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-dynamic-form',
  imports: [DynamicField, MatToolbarModule, ReactiveFormsModule, MatSnackBarModule, MatButtonModule],
  templateUrl: './dynamic-form.html',
  styleUrl: './dynamic-form.scss',
})
export class DynamicForm implements OnInit {

  snackbar = inject(MatSnackBar);

  formData = input.required<IFormData>();

  title = computed(() => this.formData().title);
  fields = computed(() => this.formData().fields);

  form = new FormGroup<{ [key: string]: FormControl }>({});

  ngOnInit(): void {
    const fields: { [key: string]: FormControl } = {};
    this.fields().forEach(field => {
      const validators = this.buildValidators(field);
      fields[field.name] = new FormControl('', validators);
    });
    this.form = new FormGroup(fields);
  }

  buildValidators(field: IFormField) {
    const validators: ValidatorFn[] = [];
    if (field.required) {
      validators.push(Validators.required);
    }
    if (field.validation) {
      validators.push(Validators.pattern(field.validation.pattern));
    }
    return validators;
  }

  formSubmit() {
    this.form.markAllAsTouched();
    if (this.form.valid) {
      console.log('Form Submitted', this.form.getRawValue());
      this.snackbar.open(`Form submitted successfully! - ${JSON.stringify(this.form.getRawValue())}`,'',{horizontalPosition: 'right', verticalPosition: 'bottom'});
    } else {
      this.snackbar.open('Form is invalid. Please correct the errors and try again.','',{horizontalPosition: 'right', verticalPosition: 'bottom'});
    }
  }

}