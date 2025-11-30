import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpHeaders } from '@angular/common/http';

interface VeiculoResponseDTO {
  id: number;
  marca: string;
  modelo: string;
  ano: number;
  placa: string;
  preco: number;
  status: 'DISPONIVEL' | 'VENDIDO';
}

@Component({
  selector: 'app-pagina-manutencao-veiculo',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './dashboard-inclusao.html',
  styleUrls: ['./dashboard-inclusao.css']
})
export class DashboardInclusao {

  titulo: string = 'Cadastro de Veículo';
  form: FormGroup;
  veiculoId?: number;
  URL = 'http://localhost:8080/';

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.form = this.fb.group({
      id: [''],
      marca: ['', Validators.required],
      modelo: ['', Validators.required],
      ano: [null, Validators.required],
      placa: ['', Validators.required],
      preco: [0, Validators.required],
      status: ['', Validators.required]
    });

    this.veiculoId = Number(this.route.snapshot.params['id']);
    if (this.veiculoId) {
      this.carregarVeiculo(this.veiculoId);
    }
  }

  private getHeaders(): HttpHeaders {
    const token = localStorage.getItem('token') || '';
    return new HttpHeaders({
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    });
  }

  carregarVeiculo(id: number) {
    this.http.get<VeiculoResponseDTO>(this.URL + `veiculos/${id}`, { headers: this.getHeaders() })
      .subscribe(res => {
        this.form.patchValue({
          id: res.id,
          marca: res.marca,
          modelo: res.modelo,
          ano: res.ano,
          placa: res.placa,
          preco: res.preco,
          status: res.status
        });
      });
  }

  submite() {
    if (!this.form.valid) {
      alert('Preencha todos os campos obrigatórios.');
      return;
    }

    const veiculo: VeiculoResponseDTO = this.form.value;

    if (this.veiculoId) {
      // Edição
      this.http.put<VeiculoResponseDTO>(this.URL + `veiculos/${this.veiculoId}`, veiculo, { headers: this.getHeaders() })
        .subscribe({
          next: () => this.router.navigate(['/dashboard']),
          error: err => alert('Erro ao editar veículo: ' + err.message)
        });
    } else {
      // Inclusão
      this.http.post<VeiculoResponseDTO>(this.URL + 'veiculos', veiculo, { headers: this.getHeaders() })
        .subscribe({
          next: () => this.router.navigate(['/dashboard']),
          error: err => alert('Erro ao incluir veículo: ' + err.message)
        });
    }
  }
}
