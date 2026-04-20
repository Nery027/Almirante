import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { AuthService } from '../../core/services/auth';
import { Component, inject } from '@angular/core';
import { InputComponent } from '../../shared/components/input/input';
import { ButtonComponent } from '../../shared/components/button/button';


@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, InputComponent, ButtonComponent],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})


export class Login {

 private authService = inject(AuthService);
  private router = inject(Router);
  private fb = inject(FormBuilder);

  loading = false;
  error = '';

  form = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required]
  });

  submit() {
    this.loading = true;
    this.error = '';

    const emailTeste = "teste@teste.com";
    const senhaTeste = "1234as";

    console.log('Botão clicado! Chamando a API do Render...');

    this.authService.login(emailTeste, senhaTeste).subscribe({
      next: (res: any) => {
        this.loading = false;
        localStorage.setItem('auth_token', res.token.accessToken);
        console.log('Login realizado! Token salvo no localStorage.');
        this.router.navigate(['/home']); 
      },
      error: (err) => {
        this.loading = false;
        this.error = 'Erro ao acordar a API ou dados inválidos.';
        console.error('Detalhes do erro:', err);
      }
    });
  }
}
