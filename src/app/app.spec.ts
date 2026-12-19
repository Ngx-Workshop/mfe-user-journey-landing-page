import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideZonelessChangeDetection(), provideRouter([])],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render title', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain(
      'Ngx-Workshop'
    );
  });

  it('keeps native headings, artwork and route links inside the adopted scope', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const host = fixture.nativeElement as HTMLElement;
    const content = host.querySelector<HTMLElement>('.landing-content.ngx-design-system');
    expect(content).not.toBeNull();
    if (!content) throw new Error('The adopted landing content is missing');
    expect(host.classList.contains('ngx-learner-theme')).toBe(true);
    expect(content.querySelectorAll('h1')).toHaveLength(1);
    expect(content.querySelector('header')?.getAttribute('aria-label')).toBe('Get started');
    expect(content.querySelectorAll('.home-row-column svg')).toHaveLength(3);
    expect(Array.from(content.querySelectorAll<HTMLAnchorElement>('.home-row-column'))
      .map(link => link.getAttribute('href'))).toEqual([
        '/sidenav/workshops/nestjs/workshop-list',
        '/assessment-test',
        '/sidenav/workshops/rxjs/workshop-list',
      ]);
  });
});
