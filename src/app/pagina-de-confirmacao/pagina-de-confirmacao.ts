import { Component, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-pagina-de-confirmacao',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './pagina-de-confirmacao.html',
  styleUrls: ['./pagina-de-confirmacao.css'],
})
export class PaginaDeConfirmacao implements OnInit {

  numeroPedido!: string;
  data!: string;

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.numeroPedido = 'HD-' + Math.floor(100000 + Math.random() * 900000);
    this.data = new Date().toLocaleDateString('pt-BR');
  }

  voltarHome(): void {
    this.router.navigate(['/home']);
  }
}
