import { supabase } from "@/integrations/supabase/client";

export type ViewerProfile = { id: string; name: string; avatar_url: string; is_kids: boolean };
const ACTIVE = "birchos.profile";
const CHOSEN = "birchos.chosen";

export function getActiveProfile(): ViewerProfile | null {
  if (typeof localStorage === "undefined") return null;
  try { return JSON.parse(localStorage.getItem(ACTIVE) ?? "null") as ViewerProfile | null; } catch { return null; }
}
export function chosenThisVisit() {
  return typeof sessionStorage !== "undefined" && sessionStorage.getItem(CHOSEN) === "1";
}
export function setActiveProfile(p: ViewerProfile | null) {
  if (p) { localStorage.setItem(ACTIVE, JSON.stringify(p)); sessionStorage.setItem(CHOSEN, "1"); }
  else { localStorage.removeItem(ACTIVE); sessionStorage.removeItem(CHOSEN); }
  window.dispatchEvent(new Event("birchos-profile"));
}

const dice = (style: string, seeds: string[]) => seeds.map(s => `https://api.dicebear.com/9.x/${style}/svg?seed=${s}`);
const photo = (ids: string[]) => ids.map(id => `https://images.unsplash.com/photo-${id}?w=320&h=320&fit=crop&auto=format&q=80`);

export const AVATARS: { label: string; items: string[] }[] = [
  { label: "Nature", items: photo(["1506905925346-21bda4d32df4","1501785888041-af3ef285b470","1470071459604-3b5ec3a7fe05","1441974231531-c6227db76b6e","1472214103451-9374bd1c798e","1464822759023-fed622ff2c3b","1500530855697-b586d89ba3ee","1447752875215-b2761acb3c5d","1469474968028-56623f02e42e","1433086966358-54859d0ed716","1418065460487-3e41a6c84dc5","1426604966848-d7adac402bff"]) },
  { label: "Animals", items: photo(["1474511320723-9a56873867b5","1437622368342-7a3d73a34c8f","1546182990-dffeafbe841d","1564349683136-77e08dba1ef7","1425082661705-1834bfd09dca","1484406566174-9da000fda645","1557050543-4d5f4e07ef46","1549366021-9f761d450615"]) },
  { label: "Gaming", items: dice("pixel-art", ["Mario", "Link", "Steve", "Kirby", "Sonic", "Zelda", "Pac", "Ryu", "Chief", "Kratos", "Lara", "Samus"]) },
  { label: "Robots", items: dice("bottts", ["Nova", "Byte", "Gear", "Volt", "Chip", "Bolt", "Rusty", "Zed", "Pixel", "Atom", "Echo", "Neo"]) },
  { label: "Anime", items: dice("lorelei", ["Sakura", "Naruto", "Goku", "Luffy", "Mikasa", "Tanjiro", "Nezuko", "Levi", "Asuka", "Rem", "Gojo", "Zoro"]) },
  { label: "Adventure", items: dice("adventurer", ["Ace", "Blue", "Coco", "Dash", "Eve", "Finn", "Gus", "Hana", "Ivy", "Jax", "Kai", "Lux"]) },
  { label: "Space", items: photo(["1462331940025-496dfbfc7564","1446776811953-b23d57bd21aa","1419242902214-272b3f66ee7a","1543722530-d2c3201371e7","1451187580459-43490279c0fa","1502134249126-9f3755a50d78","1444703686981-a3abbc4d4fe3","1454789548928-9efd52dc4031","1614728894747-a83421e2b9c9","1610296669228-602fa827fc1f","1608178398319-48f814d0750c","1506318137071-a8e063b4bec0"]) },
  { label: "Fun", items: dice("fun-emoji", ["Joy", "Wink", "Cool", "Zany", "Grin", "Silly", "Happy", "Chill", "Star", "Moon", "Sun", "Kiss"]) },
];

export async function listProfiles(): Promise<ViewerProfile[]> {
  const { data, error } = await supabase.from("viewer_profiles").select("id,name,avatar_url,is_kids").order("created_at");
  if (error) throw error;
  return data ?? [];
}
export async function saveProfile(p: { id?: string | undefined; name: string; avatar_url: string; is_kids: boolean }) {
  const { data: u } = await supabase.auth.getUser();
  if (!u.user) throw new Error("Not signed in");
  if (p.id) {
    const { error } = await supabase.from("viewer_profiles").update({ name: p.name, avatar_url: p.avatar_url, is_kids: p.is_kids }).eq("id", p.id);
    if (error) throw error;
    const a = getActiveProfile();
    if (a?.id === p.id) localStorage.setItem(ACTIVE, JSON.stringify({ ...a, ...p }));
  } else {
    const { error } = await supabase.from("viewer_profiles").insert({ user_id: u.user.id, name: p.name, avatar_url: p.avatar_url, is_kids: p.is_kids });
    if (error) throw error;
  }
}
export async function deleteProfile(id: string) {
  const { error } = await supabase.from("viewer_profiles").delete().eq("id", id);
  if (error) throw error;
  if (getActiveProfile()?.id === id) setActiveProfile(null);
}
