import { DebugElement, provideZonelessChangeDetection, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { IFormData } from '../../models/form-data.model';
import { DynamicForm } from './dynamic-form';
import { By } from '@angular/platform-browser';

describe('DynamicForm', () => {
  let component: DynamicForm;
  let fixture: ComponentFixture<DynamicForm>;
  let compiled: DebugElement;

  const mockFormData: IFormData = {
    title: 'Test Form',
    fields: [
      {
        label: 'Full Name',
        type: 'text',
        name: 'fullName',
        required: true
      },
      {
        label: 'Email',
        type: 'text',
        name: 'email',
        required: true,
        validation: {
          pattern: '^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$',
          message: 'Invalid email format'
        }
      }
    ]
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        DynamicForm,
        FormsModule,
        ReactiveFormsModule,
        MatButtonModule
      ],
      providers: [
        provideZonelessChangeDetection(),
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(DynamicForm);
    component = fixture.componentInstance;
    compiled = fixture.debugElement;
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should have formData input property', () => {
    expect(component.formData).toBeDefined();
  });

  it('should initialize form with provided formData', () => {
    fixture.componentRef.setInput('formData', mockFormData);
    fixture.detectChanges();
    expect(component.formData()).toBe(mockFormData)
    expect(component.title()).toEqual(mockFormData.title);
    expect(component.fields()).toEqual(mockFormData.fields);
  });

  it('should create form controls for each field', () => {
    fixture.componentRef.setInput('formData', mockFormData);
    fixture.detectChanges();

    mockFormData.fields.forEach(field => {
      const control = component.form?.get(field.name);
      expect(control).toBeTruthy();
    });
  });

  describe('Form Submit', () => {
    beforeEach(() => {
      fixture.componentRef.setInput('formData', mockFormData);
      fixture.detectChanges();
    });

    it('should mark form as invalid when required fields are empty', () => {
      expect(component.form?.valid).toBe(false);
    });

    it('should mark form as valid when all required fields are filled', () => {
      component.form?.get('fullName')?.setValue('John Doe');
      component.form?.get('email')?.setValue('john@example.com');
      fixture.detectChanges();

      expect(component.form?.valid).toBe(true);
    });

    it('should render submit button', () => {
      const submitButton = compiled.query(By.css('button[type="submit"]'));
      expect(submitButton).toBeTruthy();

      spyOn(component, 'formSubmit');
      submitButton.nativeElement.click();
      expect(component.formSubmit).toHaveBeenCalled();
    });
  });
});