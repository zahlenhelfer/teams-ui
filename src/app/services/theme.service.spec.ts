import { TestBed } from '@angular/core/testing';
import { ThemeService } from './theme.service';

describe('ThemeService', () => {
  function mockMatchMedia(prefersDark: boolean): void {
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: jasmine.createSpy('matchMedia').and.callFake((query: string) => ({
        matches: query === '(prefers-color-scheme: dark)' && prefersDark,
        media: query,
        onchange: null,
        addListener: jasmine.createSpy(),
        removeListener: jasmine.createSpy(),
        addEventListener: jasmine.createSpy(),
        removeEventListener: jasmine.createSpy(),
        dispatchEvent: jasmine.createSpy(),
      })),
    });
  }

  beforeEach(() => {
    localStorage.clear();
    document.documentElement.removeAttribute('data-theme');
    mockMatchMedia(false);
    TestBed.configureTestingModule({});
  });

  describe('initialization', () => {
    it('defaults to light when no localStorage value and OS prefers light', () => {
      const service = TestBed.inject(ThemeService);
      expect(service.theme).toBe('light');
      expect(service.isDark).toBeFalse();
    });

    it('starts dark when localStorage contains "dark"', () => {
      localStorage.setItem('theme', 'dark');
      const service = TestBed.inject(ThemeService);
      expect(service.theme).toBe('dark');
      expect(service.isDark).toBeTrue();
    });

    it('starts light when localStorage contains "light"', () => {
      localStorage.setItem('theme', 'light');
      const service = TestBed.inject(ThemeService);
      expect(service.theme).toBe('light');
      expect(service.isDark).toBeFalse();
    });

    it('respects OS dark preference when no localStorage value', () => {
      mockMatchMedia(true);
      const service = TestBed.inject(ThemeService);
      expect(service.theme).toBe('dark');
      expect(service.isDark).toBeTrue();
    });

    it('localStorage value takes precedence over OS dark preference', () => {
      localStorage.setItem('theme', 'light');
      mockMatchMedia(true);
      const service = TestBed.inject(ThemeService);
      expect(service.theme).toBe('light');
    });

    it('applies data-theme attribute to <html> on init', () => {
      localStorage.setItem('theme', 'dark');
      TestBed.inject(ThemeService);
      expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
    });
  });

  describe('toggle()', () => {
    it('switches from light to dark', () => {
      const service = TestBed.inject(ThemeService);
      service.toggle();
      expect(service.theme).toBe('dark');
      expect(service.isDark).toBeTrue();
    });

    it('switches from dark to light', () => {
      localStorage.setItem('theme', 'dark');
      const service = TestBed.inject(ThemeService);
      service.toggle();
      expect(service.theme).toBe('light');
      expect(service.isDark).toBeFalse();
    });

    it('persists the new theme to localStorage', () => {
      const service = TestBed.inject(ThemeService);
      service.toggle();
      expect(localStorage.getItem('theme')).toBe('dark');
      service.toggle();
      expect(localStorage.getItem('theme')).toBe('light');
    });

    it('sets data-theme="dark" on <html> when switching to dark', () => {
      const service = TestBed.inject(ThemeService);
      service.toggle();
      expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
    });

    it('sets data-theme="light" on <html> when switching back to light', () => {
      localStorage.setItem('theme', 'dark');
      const service = TestBed.inject(ThemeService);
      service.toggle();
      expect(document.documentElement.getAttribute('data-theme')).toBe('light');
    });
  });
});
