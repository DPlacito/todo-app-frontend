import { Component, inject, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../services/auth/auth.service';
import { ToastAlertComponent } from '../../../shared/toast-alert/toast-alert.component';
import { CommonModule } from '@angular/common';
import {
  ButtonDirective, CardBodyComponent, CardComponent, ColComponent,
  ContainerComponent, FormControlDirective, InputGroupComponent,
  InputGroupTextDirective, RowComponent
} from '@coreui/angular';
import { IconDirective } from '@coreui/icons-angular';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule, RouterLink, ContainerComponent,
    RowComponent, ColComponent, CardComponent, CardBodyComponent,
    InputGroupComponent, InputGroupTextDirective, IconDirective,
    FormControlDirective, ButtonDirective, ToastAlertComponent
  ],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss'
})
export class RegisterComponent {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  loading = false;
  @ViewChild('toast') toast!: ToastAlertComponent;


  registerForm: FormGroup = this.fb.group({
    nombre: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    confirmPassword: ['', [Validators.required]]
  }, {
    validators: this.passwordMatchValidator
  });

  showPassword: boolean = false;
  showPasswordConfirm: boolean = false;

  onSubmit() {
    if (this.registerForm.valid) {
      this.loading = true;
      const { nombre, email, password } = this.registerForm.value;

      this.authService.register(nombre, email, password).subscribe({
        next: () => {
          this.toast.showToast({
            header: 'Registro exitoso',
            body: '¡Cuenta creada! Redirigiendo al login...',
            color: 'success',
          });
          setTimeout(() => this.router.navigate(['/login']), 4000);
        },
        error: () => {
          this.toast.showToast({
            header: 'Error',
            body: 'Error al registrar usuario.',
            color: 'danger',
          });
          this.loading = false;
        }
      });
    }
  }

  togglePasswordVisibility(): void {
    this.showPassword = !this.showPassword;
  }

  togglePasswordConfirmVisibility(): void {
    this.showPasswordConfirm = !this.showPasswordConfirm;
  }

  passwordMatchValidator(g: FormGroup) {
    return g.get('password')?.value === g.get('confirmPassword')?.value
      ? null : { mismatch: true };
  }
}
