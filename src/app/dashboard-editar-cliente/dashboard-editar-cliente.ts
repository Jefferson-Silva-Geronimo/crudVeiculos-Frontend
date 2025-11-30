import { CommonModule } from '@angular/common';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

interface ClienteResponseDTO{
  id: number,
  nome: string,
  sobrenome: string,
  cpf: string,
  telefone: string,
  usuario_id: number
}

@Component({
  selector: 'app-dashboard-editar-cliente',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './dashboard-editar-cliente.html',
  styleUrl: './dashboard-editar-cliente.css',
})
export class DashboardEditarCliente {
  titulo: string = "Editar Cliente";
  form: FormGroup;
  clienteId?: number;
  URL: string = "http://localhost:8080/";

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    private route: ActivatedRoute,
    private router: Router
  ){
    this.form = this.fb.group({
      id: [''],
      nome: ['', Validators.required],
      sobrenome: ['', Validators.required],
      cpf: [null, Validators.required],
      telefone: ['', Validators.required],
      usuario_id: ['', Validators.required]
    });

    this.clienteId = Number(this.route.snapshot.params['id']);
    if(this.clienteId){
      this.carregarCliente(this.clienteId);
    }
  }

  private getHeaders(): HttpHeaders{
    const token = localStorage.getItem('token') || '';
    return new HttpHeaders({
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    })
  }

  carregarCliente(id: number){
    this.http.get<ClienteResponseDTO>((this.URL + `clientes/${id}`), {headers: this.getHeaders()})
    .subscribe(res => {
      this.form.patchValue({
        id: res.id,
        nome: res.nome,
        sobrenome: res.sobrenome,
        cpf: res.cpf,
        telefone: res.telefone,
        usuario_id: res.usuario_id
      });
    });
  }

  submite(){
    if(!this.form.valid){
      alert("Preencha todos os campos obrigatórios.");
      return;
    }

    const cliente: ClienteResponseDTO = this.form.value;

    if(this.clienteId){
      this.http.put<ClienteResponseDTO>(this.URL + `clientes/${this.clienteId}`, cliente, { headers: this.getHeaders() })
        .subscribe({
          next: () => this.router.navigate(['/dashboard']),
          error: err => alert('Erro ao editar veículo: ' + err.message)
        });
    }else{
      alert("Não estou recebendo o ID " + this.clienteId + ", verfique com o suporte.");
      return;
    }
  }
}
