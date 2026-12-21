import {
  type ApplicationConfig,
  inject,
  provideEnvironmentInitializer,
  provideBrowserGlobalErrorListeners,
  provideZonelessChangeDetection,
} from '@angular/core';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';

import { ThemePickerService } from '@tmdjr/ngx-theme-picker';

// Only the standalone entry point owns this setup. The federated component
// consumes the workshop shell's existing picker and never resets its selection.
export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideAnimationsAsync(),
    provideEnvironmentInitializer(() => {
      ThemePickerService.DEFAULT_THEME = 'academy';
      ThemePickerService.THEMES = [
        {
          name: 'academy',
          displayName: 'Academy',
          color: '#2249ca',
          lightTheme: 'academy-light',
          darkTheme: 'academy-dark',
        },
        {
          name: 'rewind',
          displayName: 'Rewind',
          color: '#ff69ae',
          lightTheme: 'rewind-light',
          darkTheme: 'rewind-dark',
        },
      ];
      const picker = inject(ThemePickerService);
      const preview = new URLSearchParams(location.search).get('theme');
      const family = ThemePickerService.THEMES.find(
        (t) => t.lightTheme === preview || t.darkTheme === preview
      );
      if (family) {
        picker.userSelectedTheme.set(family.name);
        picker.darkMode.set(preview === family.darkTheme);
      }
    }),
  ],
};
