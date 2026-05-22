import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from './header.component';
import { AuthService } from '../../services/auth.service';
import { ThemeService } from '../../services/theme.service';

describe('HeaderComponent', () => {
  let fixture: ComponentFixture<HeaderComponent>;
  let authServiceSpy: jasmine.SpyObj<AuthService>;
  let themeServiceSpy: jasmine.SpyObj<ThemeService>;

  function createAuthSpy(): jasmine.SpyObj<AuthService> {
    const spy = jasmine.createSpyObj('AuthService', [
      'refreshAuthState',
      'isLoggedInSync',
      'getUserInfoFromToken',
      'login',
      'logout',
      'hasRole',
      'getUserRoles',
    ]);
    spy.refreshAuthState.and.returnValue(Promise.resolve());
    spy.isLoggedInSync.and.returnValue(false);
    spy.getUserInfoFromToken.and.returnValue({ roles: [], firstName: null, username: 'testuser' });
    return spy;
  }

  async function setup(isDark: boolean): Promise<void> {
    authServiceSpy = createAuthSpy();
    themeServiceSpy = jasmine.createSpyObj('ThemeService', ['toggle'], {
      isDark,
      theme: isDark ? 'dark' : 'light',
    });

    await TestBed.configureTestingModule({
      declarations: [HeaderComponent],
      imports: [CommonModule],
      providers: [
        { provide: AuthService, useValue: authServiceSpy },
        { provide: ThemeService, useValue: themeServiceSpy },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(HeaderComponent);
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
  }

  describe('in light mode', () => {
    beforeEach(async () => setup(false));

    it('renders the theme toggle button', () => {
      const btn = fixture.nativeElement.querySelector('[data-testid="theme-toggle"]');
      expect(btn).withContext('theme toggle button must exist in the DOM').toBeTruthy();
    });

    it('calls ThemeService.toggle() when the button is clicked', () => {
      const btn = fixture.nativeElement.querySelector('[data-testid="theme-toggle"]');
      btn.click();
      expect(themeServiceSpy.toggle).toHaveBeenCalledTimes(1);
    });

    it('has aria-label "Switch to dark mode"', () => {
      const btn = fixture.nativeElement.querySelector('[data-testid="theme-toggle"]');
      expect(btn.getAttribute('aria-label')).toBe('Switch to dark mode');
    });
  });

  describe('in dark mode', () => {
    beforeEach(async () => setup(true));

    it('has aria-label "Switch to light mode"', () => {
      const btn = fixture.nativeElement.querySelector('[data-testid="theme-toggle"]');
      expect(btn.getAttribute('aria-label')).toBe('Switch to light mode');
    });
  });
});
