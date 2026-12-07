
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { Eleve } from '../../models/eleve';
import { EleveService } from '../../services/eleve.service';

@Component({
  selector: 'app-eleve-list',
  standalone: true,
  imports: [RouterLink, FormsModule],
  templateUrl: './eleve-list.html',
  styleUrl: './eleve-list.css'
})
export class EleveList implements OnInit {

  eleves: Eleve[] = [];
  chargement = true;
  recherche = '';
  suppressionEnCours: number | null = null;
  erreur = '';

  constructor(
    private eleveService: EleveService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.chargerEleves();
  }

  chargerEleves(): void {
    this.eleveService.obtenirTous().subscribe({
      next: (data) => {
        this.eleves = data;
        this.chargement = false;
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Erreur API :', error);
        this.erreur = 'Impossible de charger les élèves.';
        this.chargement = false;
        this.cdr.detectChanges();
      }
    });
  }

  get elevesFiltres(): Eleve[] {
    const terme = this.recherche.trim().toLowerCase();

    if (!terme) {
      return this.eleves;
    }

    return this.eleves.filter(eleve =>
      eleve.nom.toLowerCase().includes(terme) ||
      eleve.prenom.toLowerCase().includes(terme) ||
      eleve.email.toLowerCase().includes(terme)
    );
  }

  supprimerEleve(eleve: Eleve): void {

    const confirmation = confirm(
      `Voulez-vous vraiment supprimer ${eleve.prenom} ${eleve.nom} ?`
    );

    if (!confirmation || eleve.id === undefined) {
      return;
    }

    this.suppressionEnCours = eleve.id;
    this.erreur = '';

    this.eleveService.supprimer(eleve.id).subscribe({
      next: () => {
        this.eleves = this.eleves.filter(
          element => element.id !== eleve.id
        );

        this.suppressionEnCours = null;
        this.cdr.detectChanges();

        console.log('Élève supprimé avec succès');
      },
      error: (error) => {
        console.error('Erreur de suppression :', error);
        this.erreur = 'Impossible de supprimer cet élève.';
        this.suppressionEnCours = null;
        this.cdr.detectChanges();
      }
    });
  }
}
