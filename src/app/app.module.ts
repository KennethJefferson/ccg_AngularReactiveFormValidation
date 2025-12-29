import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { ReactiveFormsModule } from '@angular/forms';

import { AppComponent } from './app.component';

/**
 * AppModule - Root module for the Angular Reactive Form application
 *
 * Key Import: ReactiveFormsModule
 * - For template-driven forms, we use FormsModule
 * - For reactive forms, we use ReactiveFormsModule
 *
 * ReactiveFormsModule provides:
 * - FormGroup, FormControl, FormArray classes
 * - FormBuilder service for creating form controls
 * - Validators for validation rules
 * - Directives: formGroup, formControlName, formArrayName
 */
@NgModule({
  declarations: [
    AppComponent
  ],
  imports: [
    BrowserModule,
    ReactiveFormsModule  // Required for reactive forms - provides FormBuilder, FormGroup, FormControl
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
