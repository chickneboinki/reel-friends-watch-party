import { fireEvent, render, screen, waitFor, cleanup } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
const auth = vi.hoisted(() => ({
  signUp: vi.fn().mockResolvedValue({ data: { session: { user: {} } }, error: null }),
  signInWithPassword: vi.fn().mockResolvedValue({ error: null }),
  getUser: vi.fn().mockResolvedValue({ data: { user: null } }),
  onAuthStateChange: vi.fn(() => ({ data: { subscription: { unsubscribe: vi.fn() } } })),
}));
vi.mock('@/integrations/supabase/client', () => ({ supabase: { auth } }));
vi.mock('@/components/fx/Shell', () => ({ Logo: () => null }));
vi.mock('@/integrations/lovable/index', () => ({ lovable: { auth: {} } }));
vi.mock('@tanstack/react-router', () => ({ createFileRoute: () => (options: unknown) => ({ options }), useNavigate: () => vi.fn() }));
import { Route } from '@/routes/auth';
afterEach(() => { cleanup(); vi.clearAllMocks(); });
it('creates a username account without requiring an email', async () => {
  const Component = Route.options.component;
  if (!Component) throw new Error('Missing auth page');
  render(<Component />);
  fireEvent.click(screen.getByRole('button', { name: 'Create an account' }));
  fireEvent.change(screen.getByPlaceholderText('Username'), { target: { value: 'Qais' } });
  fireEvent.change(screen.getByPlaceholderText('Password'), { target: { value: 'test-password-123' } });
  fireEvent.click(screen.getByRole('button', { name: 'Sign up' }));
  await waitFor(() => expect(auth.signUp).toHaveBeenCalledWith({ email: 'qais@users.birchos.app', password: 'test-password-123', options: { emailRedirectTo: window.location.origin, data: { username: 'qais', contact_email: null } } }));
});
it('signs in with a username', async () => {
  const Component = Route.options.component;
  if (!Component) throw new Error('Missing auth page');
  render(<Component />);
  fireEvent.change(screen.getByPlaceholderText('Username or email'), { target: { value: 'Qais' } });
  fireEvent.change(screen.getByPlaceholderText('Password'), { target: { value: 'test-password-123' } });
  fireEvent.click(screen.getByRole('button', { name: /^Sign in$/ }));
  await waitFor(() => expect(auth.signInWithPassword).toHaveBeenCalledWith({ email: 'qais@users.birchos.app', password: 'test-password-123' }));
});
