/**
 * 📘 GUIDE
 * WHAT THIS FILE IS: Page Object Model for Login, Sign Up, and Forgot Password pages.
 * WHAT TO PUT HERE: User-facing locators and navigation/form actions only.
 * TECHNIQUES / TRICKS USED: Uses getByRole, getByLabel, getByPlaceholder, and getByText; contains zero expect() assertions.
 */
import { Locator, Page } from '@playwright/test';

export class AuthPage {
  readonly page: Page;
  readonly loginHeading: Locator;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly rememberMeCheckbox: Locator;
  readonly signInButton: Locator;
  readonly signUpLink: Locator;
  readonly forgotPasswordLink: Locator;
  readonly signupHeading: Locator;
  readonly fullNameInput: Locator;
  readonly emailInput: Locator;
  readonly confirmPasswordInput: Locator;
  readonly termsCheckbox: Locator;
  readonly createAccountButton: Locator;
  readonly forgotHeading: Locator;
  readonly resetEmailInput: Locator;
  readonly sendResetLinkButton: Locator;
  readonly backToLoginLink: Locator;
  readonly sidebarLogoutButton: Locator;
  readonly errorAlert: Locator;

  constructor(page: Page) {
    this.page = page;
    this.loginHeading = page.getByRole('heading', { name: /Welcome Back/i });
    this.usernameInput = page.getByPlaceholder(/Enter your username/i);
    this.passwordInput = page.getByPlaceholder(/Enter your password/i);
    this.rememberMeCheckbox = page.getByLabel(/Remember me/i);
    this.signInButton = page.getByRole('button', { name: /Sign In|Log In|Login/i });
    this.signUpLink = page.getByRole('link', { name: /Sign up/i });
    this.forgotPasswordLink = page.getByRole('link', { name: /Forgot password/i });

    this.signupHeading = page.getByRole('heading', { name: /Create an account/i });
    this.fullNameInput = page.getByPlaceholder(/Enter your full name|Full Name/i);
    this.emailInput = page.getByPlaceholder(/Enter your email|Email/i);
    this.confirmPasswordInput = page.getByPlaceholder(/Confirm your password/i);
    this.termsCheckbox = page.getByRole('checkbox');
    this.createAccountButton = page.getByRole('button', { name: /Create Account|Sign Up/i });

    this.forgotHeading = page.getByRole('heading', { name: /Forgot Password/i });
    this.resetEmailInput = page.getByPlaceholder(/Enter your email address/i);
    this.sendResetLinkButton = page.getByRole('button', { name: /Send Reset Link/i });
    this.backToLoginLink = page.getByRole('link', { name: /Back to Login/i });

    this.sidebarLogoutButton = page.getByRole('button', { name: /Logout/i }).or(page.getByText('Logout', { exact: true }));
    this.errorAlert = page.locator('[role="alert"], .text-red-500, .text-red-600, .text-destructive').first();
  }

  async gotoLogin(): Promise<void> {
    await this.page.goto('/login');
  }

  async gotoSignup(): Promise<void> {
    await this.page.goto('/signup');
  }

  async gotoForgotPassword(): Promise<void> {
    await this.page.goto('/forgot-password');
  }

  async login(username: string, password: string, remember = false): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    if (remember) {
      await this.rememberMeCheckbox.check();
    }
    await this.signInButton.click();
  }

  async logout(): Promise<void> {
    await this.sidebarLogoutButton.first().click();
  }
}
