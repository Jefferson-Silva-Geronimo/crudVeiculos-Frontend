import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

interface Veiculo {
  id: number;
  marca: string;
  modelo: string;
  ano: number;
  placa: string;
  preco: number;
  status: string;
}

@Component({
  selector: 'app-pagina-de-compra',
  imports: [],
  templateUrl: './pagina-de-compra.html',
  styleUrl: './pagina-de-compra.css',
})
export class PaginaDeCompra implements OnInit {

  veiculo: Veiculo | null = null;
  URL = "http://localhost:8080/";

  constructor(private http: HttpClient,
              private router: Router
  ){}

  private getHeaders(): HttpHeaders {
    const token = localStorage.getItem('token') || '';
    return new HttpHeaders({
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    });
  }

  ngOnInit(): void {
    const item = localStorage.getItem('itemSelecionado');

    if (item) {
      try {
        this.veiculo = JSON.parse(item) as Veiculo;
      } catch (e) {
        console.error('Erro ao converter itemSelecionado:', e);
      }
    }
  }

  comprar() {
    if (!this.veiculo){
      alert("ERRO: Veiculo não encontrado.");
      return;
    }

    const dataVenda = {
      cliente_id: localStorage.getItem("id"),
      veiculo_id: this.veiculo.id
    };

    this.http.post((this.URL + "vendas"), dataVenda, {headers: this.getHeaders()} )
      .subscribe({
        next: () => {
          alert("Compra realizada com Sucesso!");
          this.router.navigate(['/confirmacao'])
        },
        error: err => {
          console.error(err);
          alert("Erro na Compra!");
        }
      })

  }
}
