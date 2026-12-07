
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Eleve } from '../models/eleve';

@Injectable({
  providedIn: 'root'
})
export class EleveService {

  private apiUrl = 'http://localhost:8080/api/eleves';

  constructor(private http: HttpClient) {}

  // Récupérer tous les élèves
  obtenirTous(): Observable<Eleve[]> {
    return this.http.get<Eleve[]>(this.apiUrl);
  }

  // Récupérer un élève par son ID
  obtenirParId(id: number): Observable<Eleve> {
    return this.http.get<Eleve>(`${this.apiUrl}/${id}`);
  }

  // Ajouter un élève
  ajouter(eleve: Eleve): Observable<Eleve> {
    return this.http.post<Eleve>(this.apiUrl, eleve);
  }

  // Modifier un élève
  modifier(id: number, eleve: Eleve): Observable<Eleve> {
    return this.http.put<Eleve>(`${this.apiUrl}/${id}`, eleve);
  }

  // Supprimer un élève
  supprimer(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
