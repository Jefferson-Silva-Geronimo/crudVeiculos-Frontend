import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

interface VeiculoResponseDTO{
  id: number;
  marca: string;
  modelo: string;
  ano: number;
  placa: string;
  preco: number;
  status: string;
}

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit{

  URL: String = "http://localhost:8080/";
  listaVeiculos: VeiculoResponseDTO[] = [];
  itemSelecionado: VeiculoResponseDTO | undefined;

  constructor(private http: HttpClient,
              private router: Router
  ){}

  ngOnInit(): void {
    this.carregarVeiculos();
  }

  private getHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');
    return new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
  }

  carregarVeiculos(){
    this.http.get<VeiculoResponseDTO[]>((this.URL + "veiculos"), {headers: this.getHeaders()})
      .subscribe(res => {
        this.listaVeiculos = res.filter(veiculo => veiculo.status == "DISPONIVEL");
      })
  }

  detalhesVeiculo(id: number){
    this.http.get<VeiculoResponseDTO>((this.URL + `veiculos/${id}`), {headers: this.getHeaders()})
      .subscribe(res => {
        localStorage.setItem("itemSelecionado", JSON.stringify(res));

        console.log(localStorage.getItem("itemSelecionado"));

        this.router.navigate(['/compra'])
      })
  }
}
