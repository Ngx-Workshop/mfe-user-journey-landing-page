import { Component, computed, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { ThemePickerService } from '@tmdjr/ngx-theme-picker';
import { CounterSample } from './sample';
import { illustrations } from './illustrations';

// Public assets live beside the remote entry, not at the shell's root.
declare const __webpack_public_path__: string;
const assetBase = typeof __webpack_public_path__ === 'undefined' ? '' : __webpack_public_path__;
const redirect = encodeURIComponent('https://beta.ngx-workshop.io/dashboard/overview');

@Component({
  selector: 'ngx-landing-page-mfe',
  imports: [MatButtonModule, CounterSample],
  host: { class: 'ngx-learner-theme' },
  templateUrl: './app.html',
  styleUrls: ['./app.scss', './intro.scss'],
})
export class App {
  private readonly picker = inject(ThemePickerService);
  protected readonly page = location.pathname + location.search;
  protected readonly launchMask = `url("${assetBase}launch.svg")`;
  protected readonly signUp = `https://auth.ngx-workshop.io/sign-up?redirect=${redirect}`;
  protected readonly login = `https://auth.ngx-workshop.io/login?redirect=${redirect}`;
  protected readonly artwork = computed(() => {
    const family = this.picker.currentTheme() === 'rewind' ? 'rewind' : 'academy';
    const variant = this.picker.darkMode() ? 'dark' : 'light';
    return illustrations[family].map((layer) => ({
      ...layer,
      src: `${assetBase}${family}-${variant}/${layer.file}.svg`,
    }));
  });

  protected readonly steps = [
    {
      type: 'Lesson',
      title: 'Read the lesson',
      description: 'Start with one concept and see it in a working example.',
    },
    {
      type: 'Coding lab',
      title: 'Try it in code',
      description: 'Put the idea to work in a coding lab and run tests on your solution.',
    },
    {
      type: 'Assessment',
      title: 'Check your skills',
      description: 'Answer a few questions to find out what stuck and what to revisit.',
    },
  ];

  protected jump(event: MouseEvent, target: HTMLElement) {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    target.focus({ preventScroll: true });
    target.scrollIntoView({
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    });
  }
}

export default App;
