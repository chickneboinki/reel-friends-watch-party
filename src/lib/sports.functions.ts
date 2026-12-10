import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

export const getSportsFeed = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async () => { const { fetchSportsFeed } = await import("./sports.server"); return fetchSportsFeed(); });