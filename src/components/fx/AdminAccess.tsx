import { useState } from 'react';
import { useServerFn } from '@tanstack/react-start';
import { Button } from '@/components/ui/button';
import { unlockAdmin } from '@/lib/admin.functions';
export function AdminAccess() {
  const unlock = useServerFn(unlockAdmin);
  const [passkey, setPasskey] = useState('');
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  return <section className="mt-8 border-t border-border pt-6"><h2 className="mb-4 text-lg font-semibold">Admin access</h2>
    <form className="flex flex-wrap gap-3" onSubmit={async event => {
      event.preventDefault(); setBusy(true); setMessage('');
      try { await unlock({ data: { passkey } }); setMessage('Admin access enabled.'); setPasskey(''); }
      catch (error) { setMessage(error instanceof Error ? error.message : 'Please sign in first.'); }
      finally { setBusy(false); }
    }}><input aria-label="Admin passkey" type="password" autoComplete="off" value={passkey} onChange={e => setPasskey(e.target.value)} required className="rounded-md border border-input bg-background px-3 py-2" /><Button disabled={busy}>Unlock</Button></form>
    {message && <p role="status" className="mt-3 text-sm text-muted-foreground">{message}</p>}
  </section>;
}
