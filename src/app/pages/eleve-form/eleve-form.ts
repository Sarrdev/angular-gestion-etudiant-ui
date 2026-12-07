
import { Component, OnInit } from '@angular/core';
import {
  ReactiveFormsModule,
  FormBuilder,
  FormGroup,
  Validators
} from '@angular/forms';

import { ActivatedRoute, Router, RouterLink } from '@angular/router';

import { EleveService } from '../../services/eleve.service';
import { Eleve } from '../../models/eleve';

@Component({
  selector: 'app-eleve-form',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './eleve-form.html',
  styleUrl: './eleve-form.css'
})
export class EleveForm implements OnInit {

  formulaire!: FormGroup;
  erreur = '';
  enregistrement = false;

  eleveId: number | null = null;

  constructor(
    private fb: FormBuilder,
    private eleveService: EleveService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.formulaire = this.fb.group({
      nom: ['', Validators.required],
      prenom: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      telephone: [''],
      dateNaissance: ['']
    });
  }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');

    if (id !== null) {
      this.eleveId = Number(id);
      this.chargerEleve(this.eleveId);
    }
  }

  chargerEleve(id: number): void {
    this.eleveService.obtenirParId(id).subscribe({
      next: (eleve) => {
        this.formulaire.patchValue({
          nom: eleve.nom,
          prenom: eleve.prenom,
          email: eleve.email,
          telephone: eleve.telephone,
          dateNaissance: eleve.dateNaissance
        });
      },
      error: (error) => {
        console.error('Erreur de récupération :', error);
        this.erreur = 'Impossible de récupérer cet élève.';
      }
    });
  }

  ajouterEleve(): void {
    if (this.formulaire.invalid) {
      this.formulaire.markAllAsTouched();
      return;
    }

    this.enregistrement = true;
    this.erreur = '';

    const valeurs = this.formulaire.getRawValue();

    const eleve: Eleve = {
      nom: valeurs.nom,
      prenom: valeurs.prenom,
      email: valeurs.email,
      telephone: valeurs.telephone || undefined,
      dateNaissance: valeurs.dateNaissance || undefined
    };

    if (this.eleveId !== null) {
      // Modification
      this.eleveService.modifier(this.eleveId, eleve).subscribe({
        next: () => {
          this.router.navigate(['/eleves'], {
          replaceUrl: true
        });
        },
        error: (error) => {
          console.error('Erreur de modification :', error);
          this.erreur = 'Impossible de modifier cet élève.';
          this.enregistrement = false;
        }
      });

    } else {
      // Ajout
      this.eleveService.ajouter(eleve).subscribe({
        next: () => {
          this.router.navigate(['/eleves'], {
          replaceUrl: true
        });
        },
        error: (error) => {
          console.error('Erreur d’ajout :', error);
          this.erreur = 'Impossible d’enregistrer cet élève.';
          this.enregistrement = false;
        }
      });
    }
  }
}
