import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";
import { supabaseFetch } from "@/lib/supabase";
import EntranceClient from "./EntranceClient";

export const metadata: Metadata = {
  title: "Entrance Exam Selections — Sri Sai Inter College",
  description: "IIT-JEE and NEET selections from Sri Sai Inter College.",
};

interface Selection {
  id: number;
  name: string;
  exam: string;
  college?: string;
  inst?: string;
  course?: string;
  sub?: string;
  batch?: string;
  rank?: string;
  score?: string;
  quote?: string;
  photo?: string;
  type?: string;
}

export default async function EntranceToppersPage() {
  const allSels = await supabaseFetch<Selection>(
    "selections",
    "order=created_at.desc"
  );

  const jeeData = allSels
    .filter((r) => {
      const isNeet =
        r.type === "neet" || (r.exam || "").toLowerCase().includes("neet");
      return !isNeet;
    })
    .map((r) => ({
      ...r,
      college: r.college || r.inst || "",
      rank: r.rank || r.score || "",
      course: r.course || r.sub || "",
    }));

  const neetData = allSels
    .filter((r) => {
      const isNeet =
        r.type === "neet" || (r.exam || "").toLowerCase().includes("neet");
      return isNeet;
    })
    .map((r) => ({
      ...r,
      college: r.college || r.inst || "",
      rank: r.rank || r.score || "",
      course: r.course || r.sub || "",
    }));

  return (
    <SiteShell>
      <EntranceClient jeeData={jeeData} neetData={neetData} />
    </SiteShell>
  );
}
