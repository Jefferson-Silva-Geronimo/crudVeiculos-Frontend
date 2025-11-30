import { Component, OnInit } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { RouterLink } from "@angular/router";
import { FormsModule } from '@angular/forms';

interface VeiculoResponseDTO {
  id: number;
  marca: string;
  modelo: string;
  ano: number;
  placa: string;
  preco: number;
  status: string;
}

interface ClienteResponseDTO{
  id: number,
  nome: string,
  sobrenome: string,
  cpf: string,
  telefone: string,
  usuario_id: number
}

interface VendaResponseDTO{
  id: number,
  cliente_id: number,
  clienteNome: string,
  veiculo_id: number,
  veiculoMarca: string,
  veiculoModelo: string,
  precoFinal: number,
  dataVenda: string
}

@Component({
  selector: 'app-dashboard-admin',
  templateUrl: './dashboard-admin.html',
  styleUrls: ['./dashboard-admin.css'],
  standalone: true,
  imports: [RouterLink, FormsModule]
})
export class DashboardAdmin implements OnInit {

  URL: String = "http://localhost:8080/";

  secaoAtual: 'veiculos' | 'clientes' | 'vendas' = 'veiculos';
  listaVeiculos: VeiculoResponseDTO[] = [];
  listaClientes: ClienteResponseDTO[] = [];
  listaVendas: VendaResponseDTO[] = [];
  buscaId: number | null = null;

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.carregarVeiculos();
    this.carregarClientes();
    this.carregarVenda();
  }

  selecionarSecao(secao: 'veiculos' | 'clientes' | 'vendas') {
    this.secaoAtual = secao;
    if (secao === 'veiculos') this.carregarVeiculos();
  }

  private getHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');
    return new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
  }

  carregarVeiculos() {
    this.http.get<VeiculoResponseDTO[]>((this.URL + "veiculos") , { headers: this.getHeaders() })
      .subscribe(res => {
        this.listaVeiculos = res;
      });
  }

  carregarClientes(){
    this.http.get<ClienteResponseDTO[]>((this.URL + "clientes") , {headers: this.getHeaders()})
      .subscribe(res => {
        this.listaClientes = res;
      })
  }

  carregarVenda(){
    this.http.get<VendaResponseDTO[]>((this.URL + "vendas"), {headers: this.getHeaders()})
      .subscribe(res => {
        this.listaVendas = res;
      })
  }

  buscaVenda(){
    if(!this.buscaId){
      alert("Digite um ID válido.");
      return;
    }

    this.http.get<VendaResponseDTO>((this.URL + `vendas/${this.buscaId}`), {headers: this.getHeaders()})
      .subscribe({
        next: (res) => this.listaVendas = [res],
        error: () => {
          alert("Venda não encontrada!");
          this.listaVendas = [];
        }
      })
  }

  excluirVeiculo(id: number) {
    this.http.delete((this.URL + `veiculos/${id}`), { headers: this.getHeaders() })
      .subscribe(() => {
        this.carregarVeiculos();
      });
  }

  excluirCliente(id: number){
    this.http.delete((this.URL + `clientes/${id}`), {headers: this.getHeaders()})
      .subscribe(res => {
        this.carregarClientes();
      })
  }

  abrirFormVeiculo() {
    console.log('Abrir formulário de inclusão de veículo');
  }
}
