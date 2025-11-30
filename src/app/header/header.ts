import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth-service/auth-service';

@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  usuarioEmail: string | null = null;

  constructor(
    private router: Router,
    private authService: AuthService
  ) {}

  ngOnInit() {
    this.usuarioEmail = localStorage.getItem('email');

    this.authService.usuarioEmail$.subscribe(email => {
      this.usuarioEmail = email;
    });
  }

  logout() {
    this.authService.logout();
    this.usuarioEmail = null;
    this.router.navigate(['']);
  }
}
