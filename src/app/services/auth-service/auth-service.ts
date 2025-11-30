import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';

interface LoginRequest {
  email: string;
  senha: string;
}

interface LoginResponse {
  token: string;
  role: string;
  id: number;
  email: string;
}
interface RegistroRequestDTO{
  email: string,
  senha: string,
  nome: string,
  sobrenome: string,
  cpf: string,
  telefone: string
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private apiUrl = 'http://localhost:8080/auth';

  private usuarioEmailSubject = new BehaviorSubject<string | null>(localStorage.getItem('email'));
  usuarioEmail$ = this.usuarioEmailSubject.asObservable();

  constructor(private http: HttpClient) {}

  login(data: LoginRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.apiUrl}/login`, data);
  }

  rigistrar(data: RegistroRequestDTO){
    return this.http.post<{"token": String}>(`${this.apiUrl}/register`, data);
  }

  salvarToken(token: string) {
    localStorage.setItem('token', token);
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  setUsuarioEmail(email: string | null) {
    this.usuarioEmailSubject.next(email);
  }

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    localStorage.removeItem('email');
    localStorage.removeItem('id');

    this.setUsuarioEmail(null);
  }
}
