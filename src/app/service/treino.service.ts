import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { filter, map, Observable } from 'rxjs';
import { Treino } from '../models/treino.model';

@Injectable({
  providedIn: 'root'
})
export class TreinoService {

  url = "http://localhost:8080/api/treinos";

  constructor(private http: HttpClient) { } // Injeta o HttpClient

  getTreinos(): Observable<Treino[]> {
    return this.http.get<Treino[]>(this.url).pipe(
      map((response: Treino[]) =>
        response.map(treino => ({
          ...treino,
          diasTreino: treino.diasTreino.map(dia => ({
            ...dia
          }))
        }))
      )
    );
  }

}
