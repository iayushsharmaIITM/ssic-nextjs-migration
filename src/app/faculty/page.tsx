import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";
import { supabaseFetch } from "@/lib/supabase";
import FacultyClient from "./FacultyClient";

export const metadata: Metadata = {
  title: "Our Expert Staff & Faculty — Sri Sai Inter College",
  description:
    "Meet the dedicated educators and administrators of Sri Sai Inter College.",
};

interface TeamMember {
  id: number;
  name: string;
  role: string;
  dept?: string;
  qual?: string;
  exp?: string;
  bio?: string;
  photo?: string;
  type?: string;
}

export default async function FacultyPage() {
  const allTeam = await supabaseFetch<TeamMember>(
    "team",
    "order=sort_order.asc,created_at.asc"
  );

  const data = {
    admin: allTeam.filter((x) => x.type === "admin"),
    upb: allTeam.filter((x) => x.type === "upb"),
    iit: allTeam.filter((x) => x.type === "iit"),
  };

  return (
    <SiteShell>
      <FacultyClient data={data} />
    </SiteShell>
  );
}
