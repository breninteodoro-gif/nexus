import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { email } from '@angular/forms/signals';

@Component({
  selector: 'app-cadastro',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './cadastro.html',
  styleUrl: './cadastro.css',
})
export class Cadastro {
  
  
  private authService = inject(AuthService)
  private router = inject(Router)

  cadastroForm = new FormGroup ({
    name: new FormControl ("", [Validators.required]),
    email: new FormControl ("", [Validators.required, Validators.email]),
    password: new FormControl ("", [Validators.required]) 
  })

  onSubmit(): void{

    const {name, email, password} = this.cadastroForm.getRawValue();

    this.authService.cadastro(name!, email!, password!).subscribe({
      next: () => {
        alert("Cadastro realizado com sucesso! 🎉")
        this.router.navigate(['/login'])
      },
      error: (err) => {
        alert(err.error.error)
      }
    });
  }

}