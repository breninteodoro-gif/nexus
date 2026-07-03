import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [RouterLink, ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  private authService = inject(AuthService)
  private router = inject(Router)
  
  loginForm = new FormGroup ({
    email: new FormControl ("", [Validators.email, Validators.required]),
    password: new FormControl ("", [Validators.required])
  })

  onSubmit(): void {

  console.log('BOTÃO CLICADO');

  const { email, password } = this.loginForm.getRawValue();

  console.log(email);
  console.log(password);

  this.authService.login(email!, password!).subscribe({
    next: () => {
      alert("Login realizado com sucesso! 🎉");
      this.router.navigate(['/inicio'])
    },
    error: (err) => {
      console.error(err);
      alert(err.error.error);
    }
  });
}

}
