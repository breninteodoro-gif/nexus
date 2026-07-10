import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProdutoService {

  private http = inject(HttpClient);

  private readonly apiUrl = 'https://api-senai-angular.vercel.app/api/nexus/products';

  // Listar produtos
  getAll(): Observable<any> {
    return this.http.get(this.apiUrl);
  }

  // Buscar produto por ID
  getById(id: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/${id}`);
  }

  // Cadastrar produto
  cadastrar(formData: FormData): Observable<any> {
    return this.http.post(this.apiUrl, formData);
  }

  // Atualizar produto
  atualizar(id: number, formData: FormData): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, formData);
  }

  // Excluir produto
  deletar(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

}