import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth-service/auth-service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  email: string = '';
  senha: string = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  onSubmit() {

    const loginData = {
      email: this.email,
      senha: this.senha
    };

    this.authService.login(loginData).subscribe({
      next: (response) => {
        localStorage.setItem('token', response.token);
        localStorage.setItem('role', response.role);
        localStorage.setItem('id', String(response.id));
        localStorage.setItem('email', response.email);

        this.authService.setUsuarioEmail(response.email);

        console.log('Token salvo:', response.token);
        console.log('Role salva:', response.role);

        console.log("token: " + localStorage.getItem("token"));
        console.log("role: " + localStorage.getItem("role"));

        if (localStorage.getItem("role") === "ROLE_ADMIN"){
          this.router.navigate(['/dashboard']);
        }else{
          this.router.navigate(['/home']);
        }


      },
      error: () => {
        alert('Email ou senha inválidos.');
      }
    });
  }
}
