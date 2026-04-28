import { fetchTable } from "@/lib/supabase";

type TickerItem = { id: number | string; text: string };

export default async function Ticker() {
  let items: TickerItem[] = [];
  try {
    items = await fetchTable<TickerItem>(
      "ticker",
      "is_active=eq.true&order=sort_order.asc",
    );
  } catch {
    items = [];
  }

  const display = items.length
    ? items
    : [
        { id: "fallback-1", text: "Admission Open 2026-27 for All Classes" },
        { id: "fallback-2", text: "Admission Open 2026-27 for All Classes" },
      ];

  return (
    <div className="ticker">
      <div className="container">
        <div className="ticker-inner">
          <div className="ticker-label">📢 Latest News</div>
          <div className="ticker-track">
            <div className="ticker-scroll" id="ticker">
              {[...display, ...display].map((t, i) => (
                <span key={`${t.id}-${i}`}>{t.text}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
