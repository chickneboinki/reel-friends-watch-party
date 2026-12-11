import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { DEFAULT_PICTURE, readPreferences, savePreferences, usePreferences, type Picture } from "@/lib/preferences";

const PRESETS: { label: string; value: Picture }[] = [
  { label: "Default", value: DEFAULT_PICTURE },
  { label: "Dark scenes", value: { brightness: 135, contrast: 110, saturation: 105 } },
  { label: "Vivid", value: { brightness: 105, contrast: 125, saturation: 140 } },
];

/** Picture settings are saved per viewer profile and apply to every player. */
export function PictureControls() {
  const picture = usePreferences().picture;
  const set = (patch: Partial<Picture>) => { const cur = readPreferences(); savePreferences({ ...cur, picture: { ...cur.picture, ...patch } }); };
  return <div className="space-y-3">
    {([["brightness", "Brightness"], ["contrast", "Contrast"], ["saturation", "Color"]] as const).map(([key, label]) => <div key={key} className="space-y-2">
      <label className="text-sm">{label} · {picture[key]}%</label>
      <Slider aria-label={label} min={50} max={200} step={5} value={[picture[key]]} onValueChange={v => { const value = v[0]; if (value !== undefined) set({ [key]: value }); }} />
    </div>)}
    <div className="flex flex-wrap gap-2">{PRESETS.map(p => <Button key={p.label} size="sm" variant="outline" onClick={() => set(p.value)}>{p.label}</Button>)}</div>
  </div>;
}
