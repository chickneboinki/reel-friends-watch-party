import { expect, it } from 'vitest';
import { accountLogin } from '@/lib/account-identity';

it('uses the original username credential mapping for signup and sign-in', () => {
  expect(accountLogin(' Qais ', false)).toBe('qais@users.birchos.app');
  expect(accountLogin('Qais')).toBe('qais@users.birchos.app');
});
it('preserves sign-in for existing email accounts', () => {
  expect(accountLogin('Viewer@Example.com')).toBe('viewer@example.com');
});
it('does not accept an email in place of a signup username', () => {
  expect(() => accountLogin('viewer@example.com', false)).toThrow();
});