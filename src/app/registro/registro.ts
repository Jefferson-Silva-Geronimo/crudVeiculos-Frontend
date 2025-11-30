import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../services/auth-service/auth-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-registro',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './registro.html',
  styleUrls: ['./registro.css'], // plural
})
export class Registro implements OnInit {
  registroForm!: FormGroup;
  mensagemSucesso: string = '';
  mensagemErro: string = '';

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.registroForm = this.fb.group({
      nome: ['', Validators.required],
      sobrenome: ['', Validators.required],
      cpf: ['', Validators.required],
      telefone: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      senha: ['', Validators.required],
    });
  }

  onSubmit(): void {
    this.mensagemSucesso = '';
    this.mensagemErro = '';

    if (this.registroForm.invalid) {
      this.registroForm.markAllAsTouched();
      this.mensagemErro = "Preencha todos os campos corretamente.";
      return;
    }

    const payload = this.registroForm.value;

    this.authService.rigistrar(payload).subscribe({
      next: () => {
        this.mensagemSucesso = 'Cadastro realizado com sucesso! Faça login para continuar.';
        this.mensagemErro = '';
        setTimeout(() => this.router.navigate(['/']), 2000);
      },
      error: (err) => {
        console.error(err);
        this.mensagemErro = 'Erro ao cadastrar usuário. Verifique os dados e tente novamente.';
        this.mensagemSucesso = '';
      }
    });
  }
}
