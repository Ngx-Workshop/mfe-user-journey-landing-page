import { provideZonelessChangeDetection, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { ThemePickerService } from '@tmdjr/ngx-theme-picker';
import { vi } from 'vitest';
import App from './app';

describe('Workshop landing page', () => {
  function render() {
    const picker = { currentTheme: signal('academy'), darkMode: signal(false) };
    TestBed.configureTestingModule({
      imports: [App],
      providers: [
        provideZonelessChangeDetection(),
        { provide: ThemePickerService, useValue: picker },
      ],
    });
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    return { fixture, picker, host: fixture.nativeElement as HTMLElement };
  }

  it('renders the guest journey without requiring router providers', () => {
    const { host } = render();
    expect(host.classList.contains('ngx-learner-theme')).toBe(true);
    expect(host.querySelector('.ngx-design-system h1')?.textContent).toContain('Learn to code');
    expect(host.querySelectorAll('.brand')).toHaveLength(2);
    expect(host.querySelectorAll('#how-it-works article')).toHaveLength(3);
    expect(host.querySelectorAll('#sample-workshop article')).toHaveLength(3);
  });

  it('keeps all three pairs of authentication links pointed at the dashboard after auth', () => {
    const { host } = render();
    for (const [label, path] of [
      ['Create account', '/sign-up'],
      ['Log in', '/login'],
    ]) {
      const links = Array.from(host.querySelectorAll('a')).filter(
        (a) => a.textContent?.trim() === label
      );
      expect(links).toHaveLength(3);
      for (const link of links) {
        const url = new URL(link.href);
        expect(url.origin).toBe('https://auth.ngx-workshop.io');
        expect(url.pathname).toBe(path);
        expect(url.searchParams.get('redirect')).toBe(
          'https://beta.ngx-workshop.io/dashboard/overview'
        );
      }
    }
  });

  it('scrolls and moves focus within the current route for each prototype link', () => {
    const { host } = render();
    for (const id of ['how-it-works', 'sample-workshop', 'top']) {
      const target = host.querySelector<HTMLElement>('#' + id)!;
      const scroll = vi.spyOn(target, 'scrollIntoView');
      host.querySelector<HTMLAnchorElement>(`a[href$="#${id}"]`)!.click();
      expect(document.activeElement).toBe(target);
      expect(scroll).toHaveBeenCalledOnce();
    }
  });

  it('changes the complete illustration with the shell theme and mode', () => {
    const { fixture, picker, host } = render();
    for (const family of ['academy', 'rewind']) {
      picker.currentTheme.set(family);
      for (const dark of [false, true]) {
        picker.darkMode.set(dark);
        fixture.detectChanges();
        const layers = Array.from(host.querySelectorAll<HTMLImageElement>('.art img'));
        expect(layers).toHaveLength(family === 'academy' ? 8 : 12);
        for (const image of layers) {
          expect(image.src).toContain(`/${family}-${dark ? 'dark' : 'light'}/`);
          expect(image.alt).toBe('');
        }
      }
    }
  });

  it('lets a visitor retry the knowledge check and announces the result', () => {
    const { fixture, host } = render();
    const choices = host.querySelectorAll<HTMLButtonElement>('.options button');
    const feedback = host.querySelector('[role="status"]')!;
    expect(host.querySelector('[aria-pressed="true"]')).toBeNull();
    choices[2].click();
    fixture.detectChanges();
    expect(feedback.textContent).toContain('Try again');
    choices[1].click();
    fixture.detectChanges();
    expect(feedback.textContent).toContain('Correct');
    expect(choices[2].getAttribute('aria-pressed')).toBe('false');
    expect(choices[1].getAttribute('aria-pressed')).toBe('true');
  });
});
