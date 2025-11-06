"use client";

import { useMemo, useState } from "react";
import type { ReactElement, ReactNode } from "react";

type ImportanceLevel = "🔴 MEGA" | "⭕ HIGH" | "🟡 MEDIUM" | "🟢 LOW";

type AwardRecord = {
  id: string;
  importance: ImportanceLevel;
  category: string;
  awardType: string;
  organizationName: string;
  keyPerson: string;
  role: string;
  careHomeName: string;
  status: string;
};

type MonitoringSource = {
  id: string;
  name: string;
  icon: ReactElement;
  cadence: "Daily" | "Weekly";
  lastChecked: string;
  nextAction: string;
  pressure: "Stable" | "Watch" | "Critical";
};

const initialAwards: AwardRecord[] = [
  {
    id: "award-1",
    importance: "🔴 MEGA",
    category: "Carer of the Year",
    awardType: "Finalist - Sponsored",
    organizationName: "Nicholas James Care Homes",
    keyPerson: "Adi Hoffmann",
    role: "Carer",
    careHomeName: "Whitstable Nursing Home",
    status: "MEGA_SPONSOR",
  },
  {
    id: "award-2",
    importance: "🔴 MEGA",
    category: "Carer of the Year",
    awardType: "Finalist - Sponsored",
    organizationName: "Gold Care Homes",
    keyPerson: "Ellie Evans",
    role: "Carer",
    careHomeName: "Peverel Green Care Home",
    status: "MEGA_SPONSOR",
  },
  {
    id: "award-3",
    importance: "🔴 MEGA",
    category: "Carer of the Year",
    awardType: "Finalist - Sponsored",
    organizationName: "Sanctuary Care",
    keyPerson: "Ellie Meredith",
    role: "Carer",
    careHomeName: "The Beeches Residential Care Home",
    status: "MEGA_SPONSOR",
  },
  {
    id: "award-4",
    importance: "⭕ HIGH",
    category: "Carer of the Year",
    awardType: "Finalist",
    organizationName: "AgeCare Care Homes",
    keyPerson: "Eliana Correa",
    role: "Carer",
    careHomeName: "Waterbeach Lodge Care Home",
    status: "SHORTLISTED",
  },
];

const initialSources: MonitoringSource[] = [
  {
    id: "companies-house",
    name: "Companies House filings",
    icon: <CompaniesHouseIcon />,
    cadence: "Weekly",
    lastChecked: "2024-06-02",
    nextAction: "File alert for overdue accounts",
    pressure: "Watch",
  },
  {
    id: "cqc-alerts",
    name: "CQC inspection alerts",
    icon: <CqcIcon />,
    cadence: "Daily",
    lastChecked: "2024-06-04",
    nextAction: "Review 2 new 'Requires Improvement' reports",
    pressure: "Critical",
  },
  {
    id: "google-serp",
    name: "Google SERP aggregation",
    icon: <SearchStackIcon />,
    cadence: "Weekly",
    lastChecked: "2024-06-01",
    nextAction: "Investigate sentiment shift for South East region",
    pressure: "Stable",
  },
];

const defaultForm: Omit<AwardRecord, "id"> = {
  importance: "⭕ HIGH",
  category: "",
  awardType: "",
  organizationName: "",
  keyPerson: "",
  role: "",
  careHomeName: "",
  status: "",
};

export default function Home() {
  const [records, setRecords] = useState<AwardRecord[]>(initialAwards);
  const [importanceFilter, setImportanceFilter] =
    useState<ImportanceLevel | "ALL">("ALL");
  const [form, setForm] = useState(defaultForm);
  const [sources, setSources] = useState<MonitoringSource[]>(initialSources);

  const filteredRecords = useMemo(() => {
    if (importanceFilter === "ALL") {
      return records;
    }
    return records.filter((record) => record.importance === importanceFilter);
  }, [records, importanceFilter]);

  const megaCount = useMemo(
    () => records.filter((record) => record.importance === "🔴 MEGA").length,
    [records],
  );

  const watchCount = useMemo(
    () =>
      sources.filter((source) => source.pressure !== "Stable").reduce(
        (acc, source) => acc + (source.pressure === "Critical" ? 2 : 1),
        0,
      ),
    [sources],
  );

  return (
    <div className="min-h-screen bg-slate-950 pb-24 text-slate-100">
      <main className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 py-12">
        <header className="flex flex-col gap-6 rounded-3xl bg-gradient-to-br from-slate-900 via-slate-950 to-blue-900/40 p-8 shadow-2xl ring-1 ring-white/10">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.25em] text-blue-300">
                Care Intelligence Ops
              </p>
              <h1 className="mt-2 text-3xl font-semibold leading-tight text-white lg:text-4xl">
                Monitoring dashboard · UK care home sector
              </h1>
            </div>
            <div className="flex items-center gap-4 rounded-2xl bg-white/5 px-5 py-3 text-sm">
              <div className="flex flex-col leading-tight">
                <span className="text-xs uppercase tracking-wide text-blue-200">
                  Next sync window
                </span>
                <span className="font-medium text-white">
                  Friday 07 June · 06:30 BST
                </span>
              </div>
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-emerald-400/10 text-emerald-300">
                ✔
              </span>
            </div>
          </div>
          <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <SummaryTile label="Active watch targets" value={records.length} />
            <SummaryTile label="MEGA priority" value={megaCount} accent="red" />
            <SummaryTile label="Pressure alerts" value={watchCount} accent="amber" />
            <SummaryTile
              label="Last sync"
              value="04 Jun 2024 · 07:45"
              accent="blue"
            />
          </section>
        </header>

        <section className="grid gap-8 lg:grid-cols-[2fr,1fr]">
          <div className="flex flex-col gap-6">
            <div className="flex flex-col justify-between gap-4 rounded-3xl border border-white/10 bg-slate-900/60 p-6 backdrop-blur sm:flex-row sm:items-center">
              <div>
                <h2 className="text-xl font-semibold text-white">
                  Award & operator intelligence table
                </h2>
                <p className="text-sm text-slate-300">
                  Track finalists, sponsors and operators to prioritise outreach
                  and monitoring workflows.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 text-sm">
                <ImportanceFilterButton
                  active={importanceFilter === "ALL"}
                  label="All"
                  onClick={() => setImportanceFilter("ALL")}
                />
                {(["🔴 MEGA", "⭕ HIGH", "🟡 MEDIUM", "🟢 LOW"] as const).map(
                  (level) => (
                    <ImportanceFilterButton
                      key={level}
                      active={importanceFilter === level}
                      label={level}
                      onClick={() => setImportanceFilter(level)}
                    />
                  ),
                )}
              </div>
            </div>

            <div className="overflow-hidden rounded-3xl border border-white/10 bg-slate-900/60 shadow-xl">
              <div className="max-w-full overflow-x-auto">
                <table className="w-full min-w-[920px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="bg-white/5 uppercase tracking-wide text-slate-300">
                      <HeaderCell>Importance</HeaderCell>
                      <HeaderCell>Category</HeaderCell>
                      <HeaderCell>Award Type</HeaderCell>
                      <HeaderCell>Organisation</HeaderCell>
                      <HeaderCell>Key Person</HeaderCell>
                      <HeaderCell>Role</HeaderCell>
                      <HeaderCell>Care Home</HeaderCell>
                      <HeaderCell>Status</HeaderCell>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredRecords.map((record) => (
                      <tr
                        key={record.id}
                        className="border-b border-white/5 transition hover:bg-white/5"
                      >
                        <BodyCell>
                          <span className="inline-flex items-center gap-2 font-medium">
                            <span>{record.importance}</span>
                            <span className="text-xs text-slate-400">
                              {importanceLabel(record.importance)}
                            </span>
                          </span>
                        </BodyCell>
                        <BodyCell>{record.category}</BodyCell>
                        <BodyCell>{record.awardType}</BodyCell>
                        <BodyCell>
                          <div className="flex flex-col">
                            <span className="font-medium text-white">
                              {record.organizationName}
                            </span>
                            <span className="text-xs text-slate-400">
                              Linked since 2022
                            </span>
                          </div>
                        </BodyCell>
                        <BodyCell>
                          <div className="flex flex-col">
                            <span className="font-medium text-white">
                              {record.keyPerson}
                            </span>
                            <span className="text-xs text-slate-400">
                              Stakeholder contact
                            </span>
                          </div>
                        </BodyCell>
                        <BodyCell>{record.role}</BodyCell>
                        <BodyCell>{record.careHomeName}</BodyCell>
                        <BodyCell>
                          <StatusBadge status={record.status} />
                        </BodyCell>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <aside className="flex flex-col gap-6">
            <section className="rounded-3xl border border-white/10 bg-slate-900/60 p-6 shadow-xl">
              <h2 className="text-lg font-semibold text-white">
                Upsert new intelligence
              </h2>
              <p className="mt-1 text-sm text-slate-300">
                Add new award results, pipeline insights or sponsor updates for
                weekly cadences.
              </p>
              <form
                className="mt-5 flex flex-col gap-4"
                onSubmit={(event) => {
                  event.preventDefault();
                  const trimmed = Object.fromEntries(
                    Object.entries(form).map(([key, value]) => [
                      key,
                      value.trim(),
                    ]),
                  ) as typeof form;
                  const isEmpty = Object.values(trimmed).some(
                    (value) => value.length === 0,
                  );
                  if (isEmpty) {
                    return;
                  }
                  setRecords((previous) => [
                    {
                      id: `award-${Date.now()}`,
                      ...trimmed,
                    },
                    ...previous,
                  ]);
                  setForm({ ...defaultForm });
                }}
              >
                <div className="grid gap-3">
                  <label className="flex flex-col gap-2 text-sm">
                    <span className="text-xs uppercase text-slate-400">
                      Importance
                    </span>
                    <select
                      className="rounded-2xl border border-white/10 bg-slate-950/70 px-3 py-2 text-sm text-white focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/40"
                      value={form.importance}
                      onChange={(event) =>
                        setForm((prev) => ({
                          ...prev,
                          importance: event.target.value as ImportanceLevel,
                        }))
                      }
                    >
                      <option value="🔴 MEGA">🔴 MEGA · Sponsor priority</option>
                      <option value="⭕ HIGH">⭕ HIGH · Warm</option>
                      <option value="🟡 MEDIUM">🟡 MEDIUM · Monitor</option>
                      <option value="🟢 LOW">🟢 LOW · Background</option>
                    </select>
                  </label>
                  <TextInput
                    label="Category"
                    placeholder="e.g. Carer of the Year"
                    value={form.category}
                    onChange={(value) =>
                      setForm((prev) => ({ ...prev, category: value }))
                    }
                  />
                  <TextInput
                    label="Award type"
                    placeholder="e.g. Finalist - Sponsored"
                    value={form.awardType}
                    onChange={(value) =>
                      setForm((prev) => ({ ...prev, awardType: value }))
                    }
                  />
                  <TextInput
                    label="Organisation"
                    placeholder="Registered provider / sponsor"
                    value={form.organizationName}
                    onChange={(value) =>
                      setForm((prev) => ({
                        ...prev,
                        organizationName: value,
                      }))
                    }
                  />
                  <TextInput
                    label="Key person"
                    placeholder="Primary contact or awardee"
                    value={form.keyPerson}
                    onChange={(value) =>
                      setForm((prev) => ({ ...prev, keyPerson: value }))
                    }
                  />
                  <TextInput
                    label="Role"
                    placeholder="Role or title"
                    value={form.role}
                    onChange={(value) =>
                      setForm((prev) => ({ ...prev, role: value }))
                    }
                  />
                  <TextInput
                    label="Care home"
                    placeholder="Location or group"
                    value={form.careHomeName}
                    onChange={(value) =>
                      setForm((prev) => ({ ...prev, careHomeName: value }))
                    }
                  />
                  <TextInput
                    label="Status"
                    placeholder="e.g. MEGA_SPONSOR"
                    value={form.status}
                    onChange={(value) =>
                      setForm((prev) => ({ ...prev, status: value }))
                    }
                  />
                </div>
                <button
                  type="submit"
                  className="mt-4 w-full rounded-2xl bg-blue-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-300"
                >
                  Save and push to monitoring
                </button>
              </form>
            </section>

            <section className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-slate-900/60 p-6 shadow-xl">
              <h2 className="text-lg font-semibold text-white">
                Daily / weekly monitoring cadences
              </h2>
              <p className="text-sm text-slate-300">
                Adjust frequencies and track workload across your core data
                sources.
              </p>
              <div className="flex flex-col gap-4">
                {sources.map((source) => (
                  <div
                    key={source.id}
                    className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-slate-950/60 p-4"
                  >
                    <div className="flex items-start gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
                        {source.icon}
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-white">
                          {source.name}
                        </p>
                        <p className="text-xs text-slate-400">
                          Next action: {source.nextAction}
                        </p>
                      </div>
                      <span className={pressureClass(source.pressure)}>
                        {source.pressure}
                      </span>
                    </div>
                    <div className="flex flex-col gap-3 text-xs text-slate-300 sm:flex-row sm:items-center sm:justify-between">
                      <label className="flex items-center gap-2">
                        <span className="uppercase tracking-wide text-slate-400">
                          Cadence
                        </span>
                        <select
                          value={source.cadence}
                          className="rounded-xl border border-white/10 bg-slate-900/80 px-2 py-1 text-xs text-white focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500/50"
                          onChange={(event) =>
                            setSources((prev) =>
                              prev.map((item) =>
                                item.id === source.id
                                  ? {
                                      ...item,
                                      cadence: event.target.value as
                                        | "Daily"
                                        | "Weekly",
                                    }
                                  : item,
                              ),
                            )
                          }
                        >
                          <option value="Daily">Daily sweep</option>
                          <option value="Weekly">Weekly sweep</option>
                        </select>
                      </label>
                      <div className="flex flex-wrap items-center gap-3">
                        <span>
                          Last checked{" "}
                          <strong className="font-semibold text-white">
                            {formatDate(source.lastChecked)}
                          </strong>
                        </span>
                        <button
                          type="button"
                          className="rounded-xl border border-blue-400/40 px-3 py-1 text-xs font-semibold text-blue-200 transition hover:bg-blue-500/10"
                          onClick={() =>
                            setSources((prev) =>
                              prev.map((item) =>
                                item.id === source.id
                                  ? {
                                      ...item,
                                      lastChecked: new Date()
                                        .toISOString()
                                        .slice(0, 10),
                                    }
                                  : item,
                              ),
                            )
                          }
                        >
                          Mark as reviewed
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </aside>
        </section>

        <section className="grid gap-6 rounded-3xl border border-white/10 bg-slate-900/60 p-6 shadow-xl lg:grid-cols-3">
          <InsightColumn
            tone="blue"
            title="New entrants · this week"
            items={[
              {
                name: "Harbourlight Living",
                note: "Filed incorporation at Companies House on 02 Jun",
              },
              {
                name: "Kindred at Home UK",
                note: "Google news spike · hiring blitz in Midlands",
              },
            ]}
          />
          <InsightColumn
            tone="amber"
            title="At risk / closures"
            items={[
              {
                name: "Beacon Meadows Care",
                note: "CQC issued warning notice · staff ratio breach",
              },
              {
                name: "Oakridge Lodge",
                note: "Companies House flagged overdue accounts",
              },
            ]}
          />
          <InsightColumn
            tone="emerald"
            title="Financial disclosures"
            items={[
              {
                name: "Bluecrest Senior Living",
                note: "Published FY23 financials · EBITDA +14%",
              },
              {
                name: "Cedarwood Healthcare",
                note: "Weekly monitoring · waiting on confirmation statement",
              },
            ]}
          />
        </section>
      </main>
    </div>
  );
}

function SummaryTile({
  label,
  value,
  accent,
}: {
  label: string;
  value: number | string;
  accent?: "red" | "amber" | "blue";
}) {
  const accentClass =
    accent === "red"
      ? "bg-rose-500/10 text-rose-200"
      : accent === "amber"
        ? "bg-amber-500/10 text-amber-200"
        : accent === "blue"
          ? "bg-blue-500/10 text-blue-200"
          : "bg-white/5 text-white";

  return (
    <div className="flex flex-col gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-5">
      <span className="text-xs uppercase tracking-wide text-slate-300">
        {label}
      </span>
      <span
        className={`inline-flex min-h-[44px] items-center rounded-xl px-3 text-2xl font-semibold ${accentClass}`}
      >
        {value}
      </span>
    </div>
  );
}

function HeaderCell({ children }: { children: ReactNode }) {
  return (
    <th className="px-4 py-3 text-xs font-semibold tracking-wide text-slate-300">
      {children}
    </th>
  );
}

function BodyCell({ children }: { children: ReactNode }) {
  return (
    <td className="px-4 py-4 align-top text-sm text-slate-200">{children}</td>
  );
}

function importanceLabel(level: ImportanceLevel) {
  switch (level) {
    case "🔴 MEGA":
      return "Sponsor-critical";
    case "⭕ HIGH":
      return "Hot prospect";
    case "🟡 MEDIUM":
      return "Warm monitor";
    case "🟢 LOW":
      return "Background";
    default:
      return "Monitor";
  }
}

function StatusBadge({ status }: { status: string }) {
  const normalized = status.toUpperCase();
  const { bg, text } = statusColor(normalized);
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${bg} ${text}`}
    >
      {normalized}
    </span>
  );
}

function statusColor(status: string) {
  if (status.includes("MEGA")) {
    return {
      bg: "bg-rose-500/10",
      text: "text-rose-200",
    };
  }
  if (status.includes("SPONSOR")) {
    return {
      bg: "bg-purple-500/10",
      text: "text-purple-200",
    };
  }
  if (status.includes("COLD")) {
    return {
      bg: "bg-slate-500/10",
      text: "text-slate-200",
    };
  }
  return {
    bg: "bg-emerald-500/10",
    text: "text-emerald-200",
  };
}

function TextInput({
  label,
  placeholder,
  value,
  onChange,
}: {
  label: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="flex flex-col gap-2 text-sm">
      <span className="text-xs uppercase text-slate-400">{label}</span>
      <input
        className="rounded-2xl border border-white/10 bg-slate-950/70 px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/40"
        placeholder={placeholder}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  );
}

function ImportanceFilterButton({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      className={`rounded-full border px-4 py-2 text-xs font-semibold transition ${
        active
          ? "border-blue-400 bg-blue-500/20 text-blue-100 shadow-lg shadow-blue-500/20"
          : "border-white/20 text-slate-200 hover:border-blue-300/60 hover:text-blue-100"
      }`}
      onClick={onClick}
    >
      {label}
    </button>
  );
}

function pressureClass(level: MonitoringSource["pressure"]) {
  switch (level) {
    case "Critical":
      return "rounded-full bg-rose-500/20 px-3 py-1 text-xs font-semibold text-rose-200";
    case "Watch":
      return "rounded-full bg-amber-500/20 px-3 py-1 text-xs font-semibold text-amber-200";
    default:
      return "rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-semibold text-emerald-200";
  }
}

function formatDate(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return value;
  }
  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function InsightColumn({
  tone,
  title,
  items,
}: {
  tone: "blue" | "amber" | "emerald";
  title: string;
  items: { name: string; note: string }[];
}) {
  const toneClasses =
    tone === "blue"
      ? "bg-blue-500/10 text-blue-100"
      : tone === "amber"
        ? "bg-amber-500/10 text-amber-100"
        : "bg-emerald-500/10 text-emerald-100";

  return (
    <div className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-slate-950/50 p-5">
      <div className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold ${toneClasses}`}>
        {title}
      </div>
      <ul className="space-y-4 text-sm text-slate-200">
        {items.map((item) => (
          <li
            key={item.name}
            className="rounded-2xl border border-white/10 bg-white/5 p-4"
          >
            <p className="font-semibold text-white">{item.name}</p>
            <p className="mt-1 text-xs text-slate-300">{item.note}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

function CompaniesHouseIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-6 w-6 text-blue-200"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
    >
      <path
        d="M4.5 6.5h15l-2 12h-11l-2-12Z"
        fill="currentColor"
        opacity={0.1}
      />
      <path d="M9 10h6M8.5 14h7" strokeLinecap="round" />
      <path
        d="M12 3 7.5 6.5M12 3l4.5 3.5M12 3v3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CqcIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-6 w-6 text-emerald-200"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
    >
      <circle cx="12" cy="12" r="6" opacity={0.2} fill="currentColor" />
      <path
        d="M15.5 16.5a4.5 4.5 0 1 0-6 0l-1.5 2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M12 9v4l2 1" strokeLinecap="round" />
    </svg>
  );
}

function SearchStackIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-6 w-6 text-amber-200"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
    >
      <rect
        x="3"
        y="5"
        width="18"
        height="12"
        rx="2.5"
        opacity={0.15}
        fill="currentColor"
      />
      <path d="M7 9h6" strokeLinecap="round" />
      <path d="M7 13h4" strokeLinecap="round" />
      <circle cx="16.5" cy="13.5" r="2.5" />
      <path d="m18.3 15.3 2 2" strokeLinecap="round" />
    </svg>
  );
}
