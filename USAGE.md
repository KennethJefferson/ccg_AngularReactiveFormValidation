# Usage Guide - Angular Reactive Form Validation

## Quick Start

```bash
# Install dependencies
npm install

# Start development server
ng serve

# Open browser to http://localhost:4200
```

## Understanding the Code

### 1. Module Setup (app.module.ts)

The key import for reactive forms is `ReactiveFormsModule`:

```typescript
import { ReactiveFormsModule } from '@angular/forms';

@NgModule({
  imports: [
    BrowserModule,
    ReactiveFormsModule  // This is required for reactive forms
  ],
  // ...
})
export class AppModule { }
```

### 2. Component Setup (app.component.ts)

#### Imports Required

```typescript
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
```

#### Creating the Form

```typescript
export class AppComponent implements OnInit {
  myForm: FormGroup = new FormGroup({});

  constructor(private formBuilder: FormBuilder) {}

  ngOnInit(): void {
    this.myForm = this.formBuilder.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]]
    });
  }
}
```

#### Form Submission

```typescript
submitForm(): void {
  if (this.myForm.valid) {
    console.log('Form submitted:', this.myForm.value);
  }
}
```

### 3. Template Binding (app.component.html)

#### Form Group Binding

```html
<form [formGroup]="myForm" (ngSubmit)="submitForm()">
```

#### Form Control Binding

```html
<input type="text" formControlName="name">
<input type="email" formControlName="email">
```

#### Conditional Button Disable

```html
<button type="submit" [disabled]="!myForm.valid">Submit</button>
```

## Common Validators

| Validator | Usage | Description |
|-----------|-------|-------------|
| `Validators.required` | `['', Validators.required]` | Field must have a value |
| `Validators.email` | `['', Validators.email]` | Must be valid email format |
| `Validators.minLength(n)` | `['', Validators.minLength(5)]` | Minimum n characters |
| `Validators.maxLength(n)` | `['', Validators.maxLength(100)]` | Maximum n characters |
| `Validators.pattern(regex)` | `['', Validators.pattern(/^[a-z]+$/)]` | Must match pattern |
| `Validators.min(n)` | `['', Validators.min(0)]` | Minimum numeric value |
| `Validators.max(n)` | `['', Validators.max(100)]` | Maximum numeric value |

## Multiple Validators

Use an array when applying multiple validators:

```typescript
email: ['', [Validators.required, Validators.email, Validators.maxLength(50)]]
```

## Checking Validation Errors

### In Component

```typescript
hasError(controlName: string, errorType: string): boolean {
  const control = this.myForm.get(controlName);
  return control ? control.hasError(errorType) && control.touched : false;
}
```

### In Template

```html
<div *ngIf="hasError('email', 'required')">Email is required</div>
<div *ngIf="hasError('email', 'email')">Invalid email format</div>
```

## Accessing Form Values

```typescript
// Get entire form value
const formData = this.myForm.value;
// { name: 'John', email: 'john@example.com' }

// Get specific control value
const name = this.myForm.get('name')?.value;

// Check if form is valid
if (this.myForm.valid) {
  // proceed with submission
}
```

## Form States

| Property | Description |
|----------|-------------|
| `valid` | True if all controls pass validation |
| `invalid` | True if any control fails validation |
| `touched` | True if any control has been focused and blurred |
| `untouched` | True if no control has been touched |
| `dirty` | True if any control value has changed |
| `pristine` | True if no control value has changed |

## Resetting the Form

```typescript
// Reset to empty values
this.myForm.reset();

// Reset to specific values
this.myForm.reset({
  name: 'Default Name',
  email: ''
});
```

## Custom Validators

```typescript
import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

// Custom validator function
function noSpaces(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (control.value && control.value.includes(' ')) {
      return { noSpaces: true };
    }
    return null;
  };
}

// Usage
this.myForm = this.formBuilder.group({
  username: ['', [Validators.required, noSpaces()]]
});
```

## Testing the Form

1. Open `http://localhost:4200`
2. Observe the Submit button is disabled initially
3. Enter a name - button still disabled (email required)
4. Enter an invalid email (e.g., "test") - button still disabled
5. Enter a valid email (e.g., "test@example.com") - button becomes enabled
6. Click Submit - form data logged to console
