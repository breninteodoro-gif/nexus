import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
@Component({
  selector: 'app-recuperar-senha-component',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './recuperar-senha-component.html',
  styleUrls: ['./recuperar-senha-component.css']
})
export class RecuperarSenhaComponent {

  email = '';

  recuperarSenha() {

    if (!this.email) {
      alert('Digite um e-mail.');
      return;
    }

    console.log(this.email);

    alert('Se o e-mail existir, enviaremos um link de recuperação.');

  }

}