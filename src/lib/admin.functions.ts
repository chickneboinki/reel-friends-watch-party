import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';
export const unlockAdmin = createServerFn({ method: 'POST' })
  .middleware([requireSupabaseAuth])
  .inputValidator(z.object({ passkey: z.string().min(1).max(128) }))
  .handler(async ({ data, context }) => {
    const expected = process.env['ADMIN_PASSKEY'];
    if (!expected || data.passkey !== expected) throw new Error('Incorrect admin passkey.');
    const { supabaseAdmin } = await import('@/integrations/supabase/client.server');
    const { error } = await supabaseAdmin.from('user_roles').upsert({ user_id: context.userId, role: 'admin' }, { onConflict: 'user_id,role' });
    if (error) throw new Error('Could not enable admin access.');
    return { granted: true };
  });
