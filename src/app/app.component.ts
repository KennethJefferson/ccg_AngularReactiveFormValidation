import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

/**
 * AppComponent - Demonstrates Angular Reactive Forms
 *
 * Key concepts demonstrated:
 * 1. FormGroup - Container for form controls
 * 2. FormControl - Individual form field (created via FormBuilder)
 * 3. FormBuilder - Service to create form controls easily
 * 4. Validators - Built-in validation rules (required, email, etc.)
 *
 * Reactive Forms vs Template-Driven Forms:
 * - Reactive: More programmatic control, form logic in component
 * - Template-Driven: Simpler, form logic in template with ngModel
 */
@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  /**
   * The main form group containing all form controls
   * FormGroup tracks the value and validity state of a group of FormControl instances
   */
  myForm: FormGroup = new FormGroup({});

  /**
   * Flag to track if form has been submitted successfully
   */
  formSubmitted: boolean = false;

  /**
   * Store submitted data for display
   */
  submittedData: { name: string; email: string } | null = null;

  /**
   * Constructor - Inject the FormBuilder service
   *
   * FormBuilder is a shorthand service provided by ReactiveFormsModule
   * It reduces boilerplate when creating FormControl, FormGroup, or FormArray instances
   *
   * @param formBuilder - Service to create form controls
   */
  constructor(private formBuilder: FormBuilder) {}

  /**
   * OnInit lifecycle hook - Initialize the form
   *
   * We create the form structure here using FormBuilder.group()
   * This is the programmatic way to define form controls and their validators
   */
  ngOnInit(): void {
    /**
     * Create the form group using FormBuilder
     *
     * Syntax: formBuilder.group({ controlName: [initialValue, validators] })
     *
     * For single validator: [value, Validators.required]
     * For multiple validators: [value, [Validators.required, Validators.email]]
     */
    this.myForm = this.formBuilder.group({
      /**
       * Name field:
       * - Initial value: empty string
       * - Validator: required (field must have a value)
       */
      name: ['', Validators.required],

      /**
       * Email field:
       * - Initial value: empty string
       * - Validators: required AND email format
       * - Multiple validators are passed as an array
       */
      email: ['', [Validators.required, Validators.email]]
    });
  }

  /**
   * Handle form submission
   *
   * This method is called when the form is submitted via (ngSubmit)
   * The submit button is disabled when form is invalid (using [disabled]="!myForm.valid")
   * So this method only runs when form passes all validations
   */
  submitForm(): void {
    // Check if form is valid before processing
    if (this.myForm.valid) {
      // Log form data to console
      console.log('Form submitted:', this.myForm.value);

      // Store submitted data for display in template
      this.submittedData = {
        name: this.myForm.value.name,
        email: this.myForm.value.email
      };

      // Set flag to show success message
      this.formSubmitted = true;

      // Optional: Reset form after submission
      // this.myForm.reset();
    }
  }

  /**
   * Helper method to check if a specific control has an error
   * Used in template for showing validation error messages
   *
   * @param controlName - Name of the form control
   * @param errorType - Type of error to check (e.g., 'required', 'email')
   * @returns boolean - True if control has the specified error and has been touched
   */
  hasError(controlName: string, errorType: string): boolean {
    const control = this.myForm.get(controlName);
    return control ? control.hasError(errorType) && control.touched : false;
  }

  /**
   * Reset the form to initial state
   */
  resetForm(): void {
    this.myForm.reset();
    this.formSubmitted = false;
    this.submittedData = null;
  }
}
