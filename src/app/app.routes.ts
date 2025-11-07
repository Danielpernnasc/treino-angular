
import { Routes } from '@angular/router';
import { TreinosComponent } from './treinos/treinos.component';

export const routes: Routes = [

  {
    path: '', redirectTo: 'Home', pathMatch: 'full'
  },
  {
    path: 'Home', component: TreinosComponent
  },
  {
    path: 'Classic',
    loadComponent: () => import('./treinos/classic-physique/classic-physique.component').then(m => m.ClassicPhysiqueComponent)
  },
  {
    path: 'Natural',
    loadComponent: () => import('./treinos/natural-physique/natural-physique.component').then(m => m.NaturalPhysiqueComponent)
  },
  {
    path: 'Mens-Physique',
    loadComponent: () => import('./treinos/men-physique/men-physique.component').then(m => m.MenPhysiqueComponent)
  },
  {
    path: 'Open',
    loadComponent: () => import('./treinos/open-physique/open-physique.component').then(m => m.OpenPhysiqueComponent)
  }
];


