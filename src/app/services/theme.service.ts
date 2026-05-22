import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ThemeService {
  private _theme: 'light' | 'dark';

  constructor() {
    this._theme = this.resolveInitialTheme();
    this.apply();
  }

  get theme(): 'light' | 'dark' {
    return this._theme;
  }

  get isDark(): boolean {
    return this._theme === 'dark';
  }

  toggle(): void {
    this._theme = this._theme === 'light' ? 'dark' : 'light';
    localStorage.setItem('theme', this._theme);
    this.apply();
  }

  private resolveInitialTheme(): 'light' | 'dark' {
    const stored = localStorage.getItem('theme');
    if (stored === 'dark' || stored === 'light') {
      return stored;
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  private apply(): void {
    document.documentElement.setAttribute('data-theme', this._theme);
  }
}
