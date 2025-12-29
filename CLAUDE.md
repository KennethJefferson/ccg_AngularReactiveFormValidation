# CLAUDE.md - AI Assistant Instructions

## Project Overview

This is an Angular Reactive Forms demonstration project. It shows how to create forms programmatically using FormBuilder, FormGroup, and FormControl with built-in validators.

## Key Files

- `src/app/app.module.ts` - Module with ReactiveFormsModule import
- `src/app/app.component.ts` - Component with form logic
- `src/app/app.component.html` - Template with form bindings
- `src/styles.css` - Global styles

## Important Concepts

### ReactiveFormsModule vs FormsModule

- **ReactiveFormsModule** - For reactive forms (this project)
- **FormsModule** - For template-driven forms (uses ngModel)

### Form Structure

```typescript
myForm = this.formBuilder.group({
  name: ['', Validators.required],
  email: ['', [Validators.required, Validators.email]]
});
```

### Template Bindings

- `[formGroup]="myForm"` - Binds form element to FormGroup
- `formControlName="name"` - Binds input to FormControl
- `(ngSubmit)="submitForm()"` - Handles form submission
- `[disabled]="!myForm.valid"` - Disables button when invalid

## Common Tasks

### Add New Field

1. Add FormControl in `app.component.ts`:
   ```typescript
   phone: ['', Validators.pattern(/^\d{10}$/)]
   ```

2. Add input in `app.component.html`:
   ```html
   <input formControlName="phone">
   ```

### Add Custom Validator

```typescript
function customValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    // validation logic
    return isValid ? null : { customError: true };
  };
}
```

### Run Project

```bash
npm install
ng serve
# Open http://localhost:4200
```

## Dependencies

- Angular 17.3.0
- @angular/forms (ReactiveFormsModule)
- TypeScript 5.4

## Testing Checklist

1. [ ] Form starts with disabled submit button
2. [ ] Name field shows error when touched and empty
3. [ ] Email field validates format
4. [ ] Submit enables only when both fields are valid
5. [ ] Form submission logs data to console
