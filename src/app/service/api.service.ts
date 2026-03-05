import { HttpClient } from "@angular/common/http";
import { Injectable, inject } from "@angular/core";
import { Observable } from "rxjs";
import { Poder } from "../models/poder.model";

@Injectable({ providedIn: 'root' })
export class ApiService {
  private http = inject(HttpClient);
  private readonly apiUrl = "http://localhost:8080/poderes";

  getPoderes(): Observable<Poder[]> {
    // Retorno direto do Array de objetos
    return this.http.get<Poder[]>(this.apiUrl);
  }
}