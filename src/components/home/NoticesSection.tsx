import { fetchTable } from "@/lib/supabase";

type Notice = {
  id: number | string;
  type: "notice" | "calendar";
  title: string;
  body: string;
  day?: string;
  month?: string;
  badge?: string;
};

const fallbackNotices: Notice[] = [
  { id: 1, type: "notice", day: "28", month: "Feb", title: "Admission Open 2025-26", badge: "New", body: "Registration forms available at school office and online. Seats limited." },
  { id: 2, type: "notice", day: "15", month: "Mar", title: "Annual Sports Day", body: "All students are requested to participate. Parent attendance encouraged." },
  { id: 3, type: "notice", day: "10", month: "Mar", title: "UP Board Practical Exams", body: "Schedule for Class 10 & 12 practicals posted on notice board." },
  { id: 4, type: "notice", day: "5", month: "Apr", title: "Scholarship Test Registration", badge: "New", body: "Scholarship exam for new students. Register before 30 March 2025." },
];

const fallbackCalendar: Notice[] = [
  { id: 5, type: "calendar", day: "01", month: "Apr", title: "New Academic Session Begins", body: "Session 2026-27 commences for all classes." },
  { id: 6, type: "calendar", day: "15", month: "Jun", title: "First Unit Test", body: "First unit test for all classes. Syllabus will be shared shortly." },
  { id: 7, type: "calendar", day: "01", month: "Oct", title: "Half-Yearly Exams", body: "Mid-term examinations for all classes (October 2025)." },
  { id: 8, type: "calendar", day: "20", month: "Dec", title: "Winter Break", body: "School holiday from 21 December to 1 January." },
];

function NoticeItem({ n }: { n: Notice }) {
  return (
    <li className="notice-item">
      <div
        className="notice-date"
        style={n.type === "calendar" ? { background: "var(--blue-accent)" } : undefined}
      >
        <div className="day">{n.day || "—"}</div>
        <div className="mon">{n.month || "—"}</div>
      </div>
      <div className="notice-text">
        <h4>
          {n.title}
          {n.badge ? <span className="notice-badge">{n.badge}</span> : null}
        </h4>
        <p>{n.body}</p>
      </div>
    </li>
  );
}

export default async function NoticesSection() {
  let notices: Notice[] = [];
  let calendar: Notice[] = [];
  try {
    const all = await fetchTable<Notice>(
      "notices",
      "is_active=eq.true&order=sort_order.asc,created_at.desc",
    );
    notices = all.filter((n) => n.type === "notice");
    calendar = all.filter((n) => n.type === "calendar");
  } catch {
    /* fall through */
  }

  if (!notices.length) notices = fallbackNotices;
  if (!calendar.length) calendar = fallbackCalendar;

  return (
    <section className="notices" id="notices">
      <div className="container">
        <div className="section-header reveal">
          <div className="section-tag">Stay Updated</div>
          <h2 className="section-title">
            Notices & <span>Announcements</span>
          </h2>
          <div className="section-line"></div>
        </div>
        <div className="notices-grid">
          <div className="notice-card reveal-left">
            <h3>
              <i className="fas fa-bullhorn"></i> Important Notices
            </h3>
            <ul className="notice-list" id="notice-list-main">
              {notices.map((n) => (
                <NoticeItem key={n.id} n={n} />
              ))}
            </ul>
          </div>
          <div className="notice-card reveal-right">
            <h3>
              <i className="fas fa-calendar-alt"></i> Academic Calendar
            </h3>
            <ul className="notice-list" id="calendar-list-main">
              {calendar.map((n) => (
                <NoticeItem key={n.id} n={n} />
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
