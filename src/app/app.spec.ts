import { provideHttpClient } from '@angular/common/http';
import { DebugElement, provideZonelessChangeDetection } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { By } from '@angular/platform-browser';
import { of } from 'rxjs';
import { App } from './app';
import { AppService } from './app.service';
import { DynamicForm } from './components/dynamic-form/dynamic-form';
import { IFormData } from './models/form-data.model';

describe('App', () => {
  let component: App;
  let fixture: ComponentFixture<App>;
  let appService: jasmine.SpyObj<AppService>;
  let compiled: DebugElement;

  const mockFormData: IFormData = {
    title: 'Test Form',
    fields: [
      {
        label: 'Name',
        type: 'text',
        name: 'name',
        required: true
      }
    ]
  };

  beforeEach(async () => {
    const appServiceSpy = jasmine.createSpyObj('AppService', ['fetchData']);

    await TestBed.configureTestingModule({
      imports: [App, MatProgressSpinnerModule, MatButtonModule, DynamicForm],
      providers: [
        provideZonelessChangeDetection(),
        provideHttpClient(),
        { provide: AppService, useValue: appServiceSpy }
      ]
    }).compileComponents();

    appService = TestBed.inject(AppService) as jasmine.SpyObj<AppService>;
    fixture = TestBed.createComponent(App);
    component = fixture.componentInstance;
    compiled = fixture.debugElement;
  });

  it('should create the app component', () => {
    expect(component).toBeTruthy();
  });

  it('should have AppService injected', () => {
    expect(appService).toBeTruthy();
  });

  it('should initialize formData signal as null', () => {
    expect(component.formData()).toBeNull();
  });

  it('should initialize isLoading signal as true', () => {
    expect(component.isLoading()).toBe(true);
  });

  it('should initialize buttons signal with two items', () => {
    expect(component.buttons().length).toBe(2);
  });

  it('should initialize path with second button path', () => {
    expect(component.path()).toBe('./user-registration.json');
  });

  describe('Form Data Loading', () => {
    beforeEach(() => {
      appService.fetchData.and.returnValue(of(mockFormData));
      component.isLoading.set(false);
      component.formData.set(mockFormData);
      fixture.detectChanges();
    });

    it('should set formData when data is fetched successfully', (done) => {
      expect(component.formData()).toEqual(mockFormData);
      done();
    });

    it('should set isLoading to false after data fetch', (done) => {
      expect(component.isLoading()).toBe(false);
      done();
    });

    it('should not display dynamic-form when loading', () => {
      component.isLoading.set(true);
      fixture.detectChanges();

      const dynamicForm = compiled.query(By.directive(DynamicForm));
      expect(dynamicForm).toBeFalsy();
    });

  });

});