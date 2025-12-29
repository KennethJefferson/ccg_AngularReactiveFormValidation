# Angular Reactive Form Validation

A demonstration project showing how to build reactive forms in Angular using `FormBuilder`, `FormGroup`, and `FormControl` with programmatic validation.

## Overview

This project demonstrates the key concepts of Angular Reactive Forms:

- **FormGroup**: A container for form controls that tracks the value and validity state
- **FormControl**: Tracks the value and validation status of an individual form control
- **FormBuilder**: A service that provides convenient methods for creating form controls
- **Validators**: Built-in validation functions for common validation rules

## Features

- Reactive form with name and email fields
- Required field validation
- Email format validation
- Submit button disabled until form is valid
- Form submission handling

## Prerequisites

- Node.js (v18 or higher)
- npm (v9 or higher)
- Angular CLI (`npm install -g @angular/cli`)

## Installation

1. Navigate to the project directory:
   ```bash
   cd Project_AngularReactiveFormValidation
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   ng serve
   ```

4. Open your browser and navigate to `http://localhost:4200`

## Project Structure

```
Project_AngularReactiveFormValidation/
├── src/
│   ├── app/
│   │   ├── app.component.ts      # Main component with form logic
│   │   ├── app.component.html    # Form template
│   │   ├── app.component.css     # Component styles
│   │   ├── app.module.ts         # Module with ReactiveFormsModule import
│   │   └── app.config.ts         # Application configuration
│   ├── main.ts                   # Application entry point
│   ├── index.html                # HTML entry point
│   └── styles.css                # Global styles
├── angular.json                   # Angular CLI configuration
├── package.json                   # Project dependencies
├── tsconfig.json                  # TypeScript configuration
└── README.md                      # This file
```

## Key Concepts Explained

### Reactive Forms vs Template-Driven Forms

| Reactive Forms | Template-Driven Forms |
|----------------|----------------------|
| More programmatic control | Simpler, template-based |
| Uses `ReactiveFormsModule` | Uses `FormsModule` |
| Form logic in component | Form logic in template |
| Better for complex forms | Better for simple forms |
| Easier to test | Harder to test |

### FormBuilder Service

The `FormBuilder` is a shorthand service that creates `FormGroup` and `FormControl` instances:

```typescript
this.myForm = this.formBuilder.group({
  name: ['', Validators.required],
  email: ['', [Validators.required, Validators.email]]
});
```

### Validation

Built-in validators include:
- `Validators.required` - Field must have a value
- `Validators.email` - Field must be a valid email format
- `Validators.minLength(n)` - Minimum character length
- `Validators.maxLength(n)` - Maximum character length
- `Validators.pattern(regex)` - Must match regex pattern

### Template Binding

- `[formGroup]` - Binds the form element to a FormGroup
- `formControlName` - Binds an input to a FormControl within the FormGroup
- `[disabled]` - Can be bound to `!myForm.valid` to disable submit

## Usage Example

```typescript
// In component
this.myForm = this.formBuilder.group({
  name: ['', Validators.required],
  email: ['', [Validators.required, Validators.email]]
});

submitForm() {
  if (this.myForm.valid) {
    console.log('Form submitted:', this.myForm.value);
  }
}
```

```html
<!-- In template -->
<form [formGroup]="myForm" (ngSubmit)="submitForm()">
  <input formControlName="name" />
  <input formControlName="email" />
  <button [disabled]="!myForm.valid">Submit</button>
</form>
```

## License

This project is for educational purposes as part of the Java Fullstack Developer Specialization course.
