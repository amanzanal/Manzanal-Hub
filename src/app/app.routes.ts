import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth-guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'home',
    loadComponent: () =>
      import('./features/home/home').then(m => m.HomeComponent),
  },
  {
    path: 'agents/writing',
    loadComponent: () =>
      import('./features/agents/writing-agent/writing-agent')
        .then(m => m.WritingAgentComponent),
    // canActivate: [authGuard],  // ← activar cuando añadas auth
  },
  {
    path: '**',
    redirectTo: 'home',
  },
];