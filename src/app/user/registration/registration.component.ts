import { Component } from '@angular/core';
import { FormGroup, FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common'; // Import CommonModule for *ngIf
import { AuthServiceService } from '../../Shared/Services/auth-service.service';

@Component({
  selector: 'app-registration',
  standalone: true,
  imports: [ReactiveFormsModule,CommonModule],
  templateUrl: './registration.component.html',
  styleUrl: './registration.component.css'
})
export class RegistrationComponent {
  registrationForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private registrationService: AuthServiceService
  ) {
    this.registrationForm = this.fb.group(
      {
        name: ['', [Validators.required, Validators.minLength(3)]],
        age: ['', [Validators.required, Validators.min(18), Validators.max(120)]],
        username: ['', [Validators.required, Validators.minLength(5)]],
        password: ['', [Validators.required, Validators.minLength(6)]],
        confirmPassword: ['', [Validators.required]],
      },
      {
        validators: this.passwordMatchValidator,
      }
    );
  }

  // Custom validator to ensure passwords match
  passwordMatchValidator(group: FormGroup) {
    const password = group.get('password')?.value;
    const confirmPassword = group.get('confirmPassword')?.value;
    return password === confirmPassword ? null : { mismatch: true };
  }

  // Method to handle form submission
  onSubmit() {
    debugger;
    if (this.registrationForm.valid) {
      const formData = this.registrationForm.value;
      this.registrationService.register(formData).subscribe({
        next: (response: any) => {
          console.log('Registration successful:', response);
        },
        error: (error: any) => {
          console.error('Error during registration:', error);
        },
      });
    } else {
      console.log('Form is invalid');
    }
  }

}
