import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';

import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';

import { IFormField } from '../../models/form-data.model';

@Component({
  selector: 'app-dynamic-field',
  imports: [FormsModule, ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatDatepickerModule, MatSelectModule, MatCheckboxModule, NgTemplateOutlet],
  templateUrl: './dynamic-field.html',
  styleUrl: './dynamic-field.scss',
  host: { 'class': 'flex' }
})
export class DynamicField {
  ctrl = input.required<FormControl>();
  field = input.required<IFormField>();

  errorMsgs = computed<{ key: string, message: string }[]>(() => {
    const msgs: { key: string, message: string }[] = [];
    if (this.field().required) {
      msgs.push({ key: 'required', message: 'This field is required.' });
    }
    if (this.field().validation) {
      msgs.push({ key: 'pattern', message: this.field().validation!.message });
    }
    return msgs;
  });
}
