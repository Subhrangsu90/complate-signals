import { Component, computed, signal } from '@angular/core';

/**
 * Living reference for the global styles in src/styles/.
 * Code samples live in TS strings: Angular templates treat `{`, `}` and `@` as syntax,
 * so binding a string into <pre><code> is the easiest way to show code.
 */
@Component({
  selector: 'app-style-guide',
  styleUrl: './style-guide.scss',
  templateUrl: './style-guide.html',
})
export class StyleGuide {
  // --- demo state ---
  protected readonly count = signal(0);
  protected readonly doubled = computed(() => this.count() * 2);
  protected readonly log = signal<string[]>([]);
  protected readonly name = signal('');

  protected increment(): void {
    this.count.update((n) => n + 1);
    this.log.update((l) => [...l, `count → ${this.count()}`]);
  }

  protected reset(): void {
    this.count.set(0);
    this.log.set([]);
  }

  // --- snippets ---
  protected readonly counterSnippet = `import { computed, signal } from '@angular/core';

const count = signal(0);
const doubled = computed(() => count() * 2);

count.set(3);
count.update((n) => n + 1);

console.log(count(), doubled()); // 4 8`;

  protected readonly beforeSnippet = `count = 0;

increment() {
  this.count++;
}`;

  protected readonly afterSnippet = `count = signal(0);

increment() {
  this.count.update((n) => n + 1);
}`;

  protected readonly calloutMarkup = `<aside class="callout callout-tip">
  <p class="callout-title">Tip</p>
  <p>Your text here.</p>
</aside>`;

  protected readonly codeBlockMarkup = `<!-- snippet = \`const count = signal(0);\` in the .ts file -->
<figure class="code-block">
  <figcaption>counter.ts <span class="lang">ts</span></figcaption>
  <pre><code>{{ snippet }}</code></pre>
</figure>`;
}
