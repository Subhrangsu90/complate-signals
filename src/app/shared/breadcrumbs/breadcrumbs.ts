import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { filter } from 'rxjs';

export interface Crumb {
  label: string;
  url: string;
}

/**
 * Builds crumbs from the active route tree. Any route with `data: { breadcrumb: '...' }`
 * adds a crumb, so nested routes work without changes here.
 */
@Component({
  imports: [RouterLink],
  selector: 'app-breadcrumbs',
  styleUrl: './breadcrumbs.scss',
  templateUrl: './breadcrumbs.html',
})
export class Breadcrumbs {
  private readonly router = inject(Router);

  private readonly navigationEnd = toSignal(
    this.router.events.pipe(filter((e) => e instanceof NavigationEnd)),
  );

  protected readonly crumbs = computed<Crumb[]>(() => {
    this.navigationEnd(); // recompute after every navigation

    const crumbs: Crumb[] = [{ label: 'Home', url: '/' }];
    const segments: string[] = [];
    let route = this.router.routerState.snapshot.root;

    while (route.firstChild) {
      route = route.firstChild;
      segments.push(...route.url.map((s) => s.path));
      const label = route.data['breadcrumb'];
      if (typeof label === 'string') {
        crumbs.push({ label, url: '/' + segments.join('/') });
      }
    }
    return crumbs;
  });
}
