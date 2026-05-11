import { Routes } from '@angular/router';
import { TabsPage } from './tabs.page';

export const routes: Routes = [
  {
    path: 'tabs',
    component: TabsPage,
    children: [
      {
        path: 'inicio',
        loadComponent: () =>
          import('../inicio/inicio.page').then((m) => m.Tab1Page),
      },
      {
        path: 'tab1',
        redirectTo: 'inicio',
        pathMatch: 'full',
      },
      {
        path: 'tareas',
        loadComponent: () =>
          import('../tareas/tareas.page').then((m) => m.Tab2Page),
      },
      {
        path: 'tab2',
        redirectTo: 'tareas',
        pathMatch: 'full',
      },
      {
        path: 'perfil',
        loadComponent: () =>
          import('../perfil/perfil.page').then((m) => m.Tab3Page),
      },
      {
        path: 'tab3',
        redirectTo: 'perfil',
        pathMatch: 'full',
      },
      {
        path: '',
        redirectTo: 'inicio',
        pathMatch: 'full',
      },
    ],
  },
  {
    path: '',
    redirectTo: '/tabs/inicio',
    pathMatch: 'full',
  },
];
