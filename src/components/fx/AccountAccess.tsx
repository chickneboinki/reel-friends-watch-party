import { createContext, useContext, useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { LogOut, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";

export const AccountContext = createContext<boolean | null>(null);

export function AccountAccess() {
  const signedIn = useContext(AccountContext);
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(false);
  const signOut = async () => {
    setBusy(true);
    setError(false);
    try {
      await queryClient.cancelQueries();
      queryClient.clear();
      const result = await supabase.auth.signOut();
      if (result.error) throw result.error;
      await navigate({ to: "/auth", replace: true });
    } catch { setError(true); }
    finally { setBusy(false); }
  };
  return (
    <div className="flex items-center gap-1 shrink-0">
      {signedIn ? <>
        <Button asChild variant="ghost" size="icon" title="Account settings"><Link to="/settings" aria-label="Account settings"><Settings /></Link></Button>
        <Button variant="ghost" size="icon" disabled={busy} onClick={signOut} title="Sign out" aria-label="Sign out"><LogOut /></Button>
        {error && <span role="alert" className="text-xs text-destructive">Try signing out again.</span>}
      </> : <Button asChild variant="default" className="shrink-0"><Link to="/auth">Sign in</Link></Button>}
    </div>
  );
}