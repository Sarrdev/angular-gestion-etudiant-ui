import { Routes } from '@angular/router';

import { EleveForm } from './pages/eleve-form/eleve-form';
import { EleveList } from './pages/eleve-list/eleve-list';

export const routes: Routes = [
  // Page d'accueil : liste des élèves
  {
    path: '',
    redirectTo: 'eleves',
    pathMatch: 'full'
  },

  // Liste des élèves
  {
    path: 'eleves',
    component: EleveList
  },

  // Ajouter un élève
  {
    path: 'eleves/nouveau',
    component: EleveForm
  },

  // Modifier un élève
  {
    path: 'eleves/modifier/:id',
    component: EleveForm
  },

  // Redirection des URL inconnues
  {
    path: '**',
    redirectTo: 'eleves'
  }
];