/* eslint-disable @next/next/no-img-element */
"use client";

import { useState } from "react";
import "./faculty.css";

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

type TabKey = "admin" | "upb" | "iit";

const tabMeta: Record<
  TabKey,
  { icon: string; label: string; panelTag: string; panelTitle: [string, string]; panelDesc: string; badgeSuffix: string; iconCls: string; photoBg: string; stripe: string; roleCls: string; }
> = {
  admin: {
    icon: "fas fa-user-shield",
    label: "Administrative Officers",
    panelTag: "Administrative Officers",
    panelTitle: ["Leadership &", "Management"],
    panelDesc: "The dedicated administrative team that keeps Sri Sai Inter College running smoothly every day.",
    badgeSuffix: "Officers",
    iconCls: "fc-icon-admin",
    photoBg: "fc-bg-admin",
    stripe: "fc-stripe-admin",
    roleCls: "fc-role-admin",
  },
  upb: {
    icon: "fas fa-chalkboard-teacher",
    label: "Faculty (Lakhperabagh Branch)",
    panelTag: "UP Board Faculty",
    panelTitle: ["Experienced", "Educators"],
    panelDesc: "Passionate teachers bringing decades of UP Board expertise to every classroom.",
    badgeSuffix: "Faculty",
    iconCls: "fc-icon-upb",
    photoBg: "fc-bg-upb",
    stripe: "fc-stripe-upb",
    roleCls: "fc-role-upb",
  },
  iit: {
    icon: "fas fa-atom",
    label: "Faculty (Barel Branch)",
    panelTag: "IIT-JEE / NEET Faculty",
    panelTitle: ["Premium", "Expert Team"],
    panelDesc: "IIT alumni and subject specialists dedicated to cracking India's toughest entrance exams.",
    badgeSuffix: "Experts",
    iconCls: "fc-icon-iit",
    photoBg: "fc-bg-iit",
    stripe: "fc-stripe-iit",
    roleCls: "fc-role-iit",
  },
};

const presetDepts: Record<TabKey, string[]> = {
  admin: ["Principal", "Incharge", "Clerk", "Office Staff"],
  upb: ["Hindi", "English", "Physics", "Chemistry", "Mathematics", "Social Science", "Mental Ability", "Computer Science", "Biology", "Art and Crafts"],
  iit: ["Hindi", "English", "Physics", "Chemistry", "Mathematics", "Social Science", "Mental Ability", "Computer Science", "Biology", "Art and Crafts"],
};

export default function FacultyClient({
  data,
}: {
  data: Record<TabKey, TeamMember[]>;
}) {
  const [tab, setTab] = useState<TabKey>("admin");
  const [search, setSearch] = useState("");
  const [dept, setDept] = useState("all");

  const meta = tabMeta[tab];
  const list = data[tab].filter((m) => {
    const q = search.toLowerCase();
    const matchesSearch =
      !q ||
      (m.name || "").toLowerCase().includes(q) ||
      (m.role || "").toLowerCase().includes(q) ||
      (m.dept || "").toLowerCase().includes(q);
    const matchesDept =
      dept === "all" ||
      (m.dept && m.dept.toLowerCase() === dept.toLowerCase()) ||
      (m.role && m.role.toLowerCase().includes(dept.toLowerCase()));
    return matchesSearch && matchesDept;
  });

  function switchTo(t: TabKey) {
    setTab(t);
    setSearch("");
    setDept("all");
  }

  return (
    <>
      {/* HERO */}
      <div className="fc-hero">
        <div className="fc-hero-overlay"></div>
        <div className="container" style={{ position: "relative", zIndex: 2 }}>
          <h1>
            Our Expert <span>Staff &amp; Faculty</span>
          </h1>
          <p>
            Dedicated educators and administrators committed to nurturing every
            student&apos;s potential and ensuring academic excellence.
          </p>
          <div className="fc-hero-counts">
            <div className="fc-hc">
              <div className="fc-hc-n">{data.admin.length}+</div>
              <div className="fc-hc-l">Admin Officers</div>
            </div>
            <div className="fc-hc">
              <div className="fc-hc-n">{data.upb.length}+</div>
              <div className="fc-hc-l">UP Board Faculty</div>
            </div>
            <div className="fc-hc">
              <div className="fc-hc-n">{data.iit.length}+</div>
              <div className="fc-hc-l">IIT/NEET Experts</div>
            </div>
          </div>
        </div>
      </div>

      {/* TABS */}
      <div className="fc-mega-tabs">
        <div className="container">
          <div className="fc-tabs-row">
            {(["admin", "upb", "iit"] as TabKey[]).map((t) => (
              <button
                key={t}
                className={`fc-mega-tab ${tab === t ? `fc-active-${t}` : ""}`}
                onClick={() => switchTo(t)}
              >
                <div className={`fc-tab-icon fc-ti-${t}`}>
                  <i className={tabMeta[t].icon}></i>
                </div>
                {tabMeta[t].label}
                <span className="fc-tab-count">{data[t].length}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* FILTER BAR */}
      <div className="fc-filter-bar">
        <div className="container">
          <div className="fc-filter-inner">
            <div className="fc-filter-search">
              <i className="fas fa-search"></i>
              <input
                type="text"
                placeholder="Search by name or subject…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div className="fc-dept-wrap">
              <span className="fc-dept-label">Dept:</span>
              <button
                className={`fc-dept-pill ${dept === "all" ? `fc-dp-active-${tab}` : ""}`}
                onClick={() => setDept("all")}
              >
                ✦ All
              </button>
              {presetDepts[tab].map((d) => (
                <button
                  key={d}
                  className={`fc-dept-pill ${dept === d ? `fc-dp-active-${tab}` : ""}`}
                  onClick={() => setDept(d)}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* PANEL */}
      <section className="fc-panel">
        <div className="container">
          <div className="fc-panel-header">
            <div>
              <div className={`fc-tag fc-tag-${tab}`}>
                <i className={meta.icon} style={{ marginRight: 6 }}></i>
                {meta.panelTag}
              </div>
              <h2>
                {meta.panelTitle[0]}{" "}
                <span>{meta.panelTitle[1]}</span>
              </h2>
              <p>{meta.panelDesc}</p>
            </div>
            <span className={`fc-cnt-badge fc-badge-${tab}`}>
              {list.length} {meta.badgeSuffix}
            </span>
          </div>

          {list.length === 0 ? (
            <div className="fc-empty">
              <i className="fas fa-search"></i>
              <p>No results found. Try a different name or department.</p>
            </div>
          ) : (
            <div className="fc-members-grid">
              {list.map((m, i) => (
                <div
                  key={m.id}
                  className="fc-member-card"
                  style={{ animationDelay: `${i * 0.07}s` }}
                >
                  <div className={`fc-card-stripe ${meta.stripe}`}></div>
                  <div className="fc-mc-body">
                    <div className="fc-member-photo-wrap">
                      <div className={`fc-member-photo ${meta.photoBg}`}>
                        {m.photo ? (
                          <img src={m.photo} alt={m.name} />
                        ) : (
                          <i className={`${meta.icon} ${meta.iconCls}`}></i>
                        )}
                      </div>
                    </div>
                    <div className="fc-member-name">{m.name}</div>
                    <div className={`fc-member-role ${meta.roleCls}`}>
                      {m.role}
                    </div>
                    {m.dept && (
                      <div className="fc-member-dept">{m.dept}</div>
                    )}
                    {m.qual && (
                      <div className="fc-member-qual">
                        <i className="fas fa-graduation-cap"></i> {m.qual}
                      </div>
                    )}
                    {m.exp && (
                      <span className="fc-member-exp">{m.exp}</span>
                    )}
                    {m.bio && (
                      <div className="fc-member-bio">
                        &ldquo;{m.bio}&rdquo;
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
