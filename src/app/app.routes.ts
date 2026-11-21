import { Routes } from '@angular/router';
import { CHAPTERS } from '@chapters/chapters';

export const routes: Routes = [
  {
    path: '',
    title: 'Angular Signals',
    loadComponent: () => import('@app/home/home').then((m) => m.Home),
  },
  ...CHAPTERS.map((c) => {
    const label = `${c.number} · ${c.title}`;
    return {
      path: c.slug,
      title: label,
      data: { breadcrumb: label },
      loadComponent: c.load,
    };
  }),
  {
    path: 'style-guide',
    title: 'Style guide',
    data: { breadcrumb: 'Style guide' },
    loadComponent: () => import('@app/style-guide/style-guide').then((m) => m.StyleGuide),
  },
  { path: '**', redirectTo: '' },
];
