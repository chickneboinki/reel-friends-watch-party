import { useEffect } from "react";
import { Link } from "@tanstack/react-router";
import { Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { usePreferences } from "@/lib/preferences";

export function Personalization() {
  const p = usePreferences();
  useEffect(() => {
    document.documentElement.dataset["accent"] = p.accent;
    document.documentElement.dataset["appearance"] = p.appearance;
    document.documentElement.dataset["motion"] = p.motion ? "on" : "off";
  }, [p]);
  return <Button asChild variant="outline" size="icon" className="fixed bottom-4 right-18 z-[100] size-11 rounded-full bg-background/80 backdrop-blur" title="Settings"><Link to="/settings" aria-label="Settings"><Settings /></Link></Button>;
}