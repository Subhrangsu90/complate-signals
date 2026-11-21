import { Type } from '@angular/core';

export interface Chapter {
  /** URL path, also the folder name, e.g. `01-writable-signals`. */
  slug: string;
  /** Two-digit chapter number taken from the slug. */
  number: string;
  title: string;
  load: () => Promise<Type<unknown>>;
}

const chapter = (slug: string, title: string, load: Chapter['load']): Chapter => ({
  slug,
  number: slug.split('-')[0],
  title,
  load,
});

/** Single source of truth: routes and the home page chips are both built from this list. */
export const CHAPTERS: readonly Chapter[] = [
  chapter('01-writable-signals', 'Writable Signals', () =>
    import('@chapters/01-writable-signals/writable-signals').then((m) => m.WritableSignals),
  ),
  chapter('02-computed-signals', 'Computed Signals', () =>
    import('@chapters/02-computed-signals/computed-signals').then((m) => m.ComputedSignals),
  ),
];
