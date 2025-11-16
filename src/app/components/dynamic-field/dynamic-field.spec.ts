import { DebugElement, provideZonelessChangeDetection } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatNativeDateModule } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { DynamicField } from './dynamic-field';
import { IFormField } from '../../models/form-data.model';
import { By } from '@angular/platform-browser';

describe('DynamicField', () => {
  let component: DynamicField;
  let fixture: ComponentFixture<DynamicField>;
  let compiled: DebugElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        DynamicField,
        ReactiveFormsModule,
        MatFormFieldModule,
        MatInputModule,
        MatDatepickerModule,
        MatSelectModule,
        MatCheckboxModule,
        MatNativeDateModule
      ],
      providers: [provideZonelessChangeDetection()]
    }).compileComponents();

    fixture = TestBed.createComponent(DynamicField);
    component = fixture.componentInstance;
    compiled = fixture.debugElement;
  });

  describe('Component Creation', () => {
    it('should create the component', () => {
      expect(component).toBeTruthy();
    });

    it('should have ctrl input property', () => {
      expect(component.ctrl).toBeDefined();
    });

    it('should have field input property', () => {
      expect(component.field).toBeDefined();
    });

    it('should have errorMsgs computed signal', () => {
      expect(component.errorMsgs).toBeDefined();
    });
  });

  describe('Text Field Rendering', () => {
    beforeEach(() => {
      const field: IFormField = {
        label: 'Full Name',
        type: 'text',
        name: 'fullName',
        required: true
      };
      const ctrl = new FormControl('', Validators.required);

      fixture.componentRef.setInput('field', field);
      fixture.componentRef.setInput('ctrl', ctrl);
      fixture.detectChanges();
    });

    it('should display field label', () => {
      const label = compiled.query(By.css('mat-label'));
      expect(label.nativeElement.textContent).toContain('Full Name');
    });

    it('should render text input field', () => {
      const input = compiled.query(By.css('input[type="text"]'));
      expect(input).toBeTruthy();

      component.ctrl().setValue('Chandra');
      fixture.detectChanges();

      expect(component.ctrl().value).toEqual('Chandra');
    });
  });

  describe('Textarea Field Rendering', () => {
    beforeEach(() => {
      const field: IFormField = {
        label: 'About Yourself',
        name: 'about',
        type: 'textarea'
      };
      const ctrl = new FormControl('');

      fixture.componentRef.setInput('field', field);
      fixture.componentRef.setInput('ctrl', ctrl);
      fixture.detectChanges();
    });

    it('should render textarea field', () => {
      const textarea = compiled.query(By.css('textarea'));
      expect(textarea).toBeTruthy();
    });
  });

  describe('Date Field Rendering', () => {
    beforeEach(() => {
      const field: IFormField = {
        label: 'Date of Birth',
        type: 'date',
        name: 'dob'
      };
      const ctrl = new FormControl('');

      fixture.componentRef.setInput('field', field);
      fixture.componentRef.setInput('ctrl', ctrl);
      fixture.detectChanges();
    });

    it('should render date input field', () => {
      const input = compiled.query(By.css('input[matInput]'));
      expect(input).toBeTruthy();
    });
  });

  describe('Dropdown Field Rendering', () => {
    beforeEach(() => {
      const field: IFormField = {
        label: 'Gender',
        name: 'gender',
        type: 'dropdown',
        options: [
          'Male',
          'Female',
          'Other'
        ],
        required: true
      };
      const ctrl = new FormControl('', [Validators.required]);

      fixture.componentRef.setInput('field', field);
      fixture.componentRef.setInput('ctrl', ctrl);
      fixture.detectChanges();
    });

    it('should render mat-select element', () => {
      const select = compiled.query(By.css('mat-select:not([multiple])'));
      expect(select).toBeTruthy();

      expect(component.ctrl().hasError('required')).toBeTruthy();
    });
  });

  describe('Multiselect Field Rendering', () => {
    beforeEach(() => {
      const field: IFormField = {
        label: 'Hobbies',
        name: 'hobbies',
        type: 'multiselect',
        options: [
          'Reading',
          'Sports',
          'Music',
          'Travel'
        ]
      };
      const ctrl = new FormControl([]);

      fixture.componentRef.setInput('field', field);
      fixture.componentRef.setInput('ctrl', ctrl);
      fixture.detectChanges();
    });

    it('should render mat-select with multiple attribute', () => {
      const select = compiled.query(By.css('mat-select.mat-mdc-select-multiple'));
      console.log(select);
      expect(select).toBeTruthy();
    });
  });

  describe('Checkbox Field Rendering', () => {
    beforeEach(() => {
      const field: IFormField = {
        label: "Subscribe to newsletter",
        name: "subscribe",
        type: "checkbox"
      };
      const ctrl = new FormControl(false);

      fixture.componentRef.setInput('field', field);
      fixture.componentRef.setInput('ctrl', ctrl);
      fixture.detectChanges();
    });

    it('should render mat-checkbox element', () => {
      const checkbox = compiled.query(By.css('mat-checkbox'));
      expect(checkbox).toBeTruthy();
    });
  });


});