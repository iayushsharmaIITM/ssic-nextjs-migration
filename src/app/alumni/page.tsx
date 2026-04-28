import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";
import { supabaseFetch } from "@/lib/supabase";
import AlumniClient from "./AlumniClient";

export const metadata: Metadata = {
  title: "Notable Alumni — Sri Sai Inter College",
  description: "Our proud alumni who have gone on to achieve great things.",
};

interface Alumni {
  id: number;
  name: string;
  batch?: string;
  role?: string;
  org?: string;
  location?: string;
  quote?: string;
  photo?: string;
  category?: string;
}

export default async function AlumniPage() {
  const alumni = await supabaseFetch<Alumni>(
    "alumni",
    "order=created_at.desc"
  );

  return (
    <SiteShell>
      <AlumniClient initialAlumni={alumni} />
    </SiteShell>
  );
}
