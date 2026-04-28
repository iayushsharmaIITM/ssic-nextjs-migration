import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";
import { supabaseFetch } from "@/lib/supabase";
import ToppersClient from "./ToppersClient";

export const metadata: Metadata = {
  title: "Hall of Fame — Sri Sai Inter College",
  description:
    "Celebrating the brilliant minds who have made Sri Sai Inter College proud with outstanding Board results.",
};

interface Topper {
  id: number;
  name: string;
  score: string;
  class?: string;
  cls?: string;
  year: string;
  father?: string;
  subject?: string;
  quote?: string;
  photo?: string;
}

export default async function ToppersPage() {
  const toppers = await supabaseFetch<Topper>(
    "toppers",
    "order=created_at.desc"
  );

  return (
    <SiteShell>
      <ToppersClient initialToppers={toppers} />
    </SiteShell>
  );
}
