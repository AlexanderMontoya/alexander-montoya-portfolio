import { Routes } from '@angular/router';

export const routes: Routes = [
    {
      path: '',
      pathMatch: 'full',
      title: 'Alexander Montoya - Software Developer',
      loadComponent: () =>
          import('./features/home/home-page/home-page').then(m => m.HomePage),
    },
];
