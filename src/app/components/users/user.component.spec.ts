import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterTestingModule } from '@angular/router/testing';
import { Helpers } from '../../helpers/helpers';
import { TokenService } from '../../services/token.service';
import { UserComponent } from './user.component';

describe('UserComponent', () => {
  let component: UserComponent;
  let fixture: ComponentFixture<UserComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [UserComponent],
      imports: [ReactiveFormsModule, RouterTestingModule],
      providers: [
        { provide: Helpers, useValue: { isAuthenticated: () => true } },
        { provide: TokenService, useValue: {} }
      ]
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(UserComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('displays validation messages for invalid username, email, and phone values', () => {
    component.username.setValue('short');
    component.email.setValue('not-an-email');
    component.phoneNumber.setValue('123abc');
    component.newPassword.setValue('short');

    component.submitForm();
    fixture.detectChanges();

    const text = fixture.nativeElement.textContent;
    expect(component.userProfileForm.invalid).toBe(true);
    expect(text).toContain('Username must be at least 10 characters long.');
    expect(text).toContain('Enter a valid email address.');
    expect(text).toContain('Phone number must contain digits only.');
    expect(text).toContain('New password must be at least 10 characters long.');
  });

  it('displays required messages after submitting empty required fields', () => {
    component.username.setValue('');
    component.email.setValue('');

    component.submitForm();
    fixture.detectChanges();

    const text = fixture.nativeElement.textContent;
    expect(text).toContain('Username is required.');
    expect(text).toContain('Email is required.');
  });

  it('validates password change completeness and matching confirmation', () => {
    component.newPassword.setValue('newPassword123');
    expect(component.userProfileForm.hasError('passwordChangeIncomplete')).toBe(true);

    component.password.setValue('currentPassword123');
    component.confirmNewPassword.setValue('differentPassword123');
    expect(component.userProfileForm.hasError('passwordChangeIncomplete')).toBe(false);
    expect(component.userProfileForm.hasError('passwordMismatch')).toBe(true);

    component.confirmNewPassword.setValue('newPassword123');
    expect(component.userProfileForm.hasError('passwordMismatch')).toBe(false);
  });
});
