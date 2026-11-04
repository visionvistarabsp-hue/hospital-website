"use client";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import type { QueueToken } from "@/lib/admin-data";
import { HeartPulse } from "lucide-react";

function NowServing({ token }: { token: QueueToken | undefined }) {
  if (!token) {
    return (
      <div className="rounded-3xl border border-slate-200 bg-white p-8 text-center">
        <p className="text-4xl font-extrabold text-slate-300">No active token</p>
        <p className="mt-2 text-sm text-slate-400">Waiting for reception to call the next patient.</p>
      </div>
    );
  }
  return (
    <div className="rounded-3xl border-2 border-emerald-300 bg-gradient-to-br from-emerald-500 to-emerald-600 p-8 text-white shadow-xl">
      <p className="text-sm font-bold uppercase tracking-widest text-emerald-100">Now Serving</p>
      <p className="mt-2 text-7xl font-black tracking-tight">
        Tok-{String(token.number).padStart(2, "0")}
      </p>
      <p className="mt-3 text-2xl font-bold">{token.patient.name}</p>
    </div>
  );
}

export default function QueueDisplay({ tokens }: { tokens: QueueToken[] }) {
  const router = useRouter();
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const t = setInterval(() => {
      router.refresh();
      setNow(new Date());
    }, 5000);
    return () => clearInterval(t);
  }, [router]);

  const byDoctor = useMemo(() => {
    const map = new Map<string, QueueToken[]>();
    for (const t of tokens) {
      if (t.status === "completed" || t.status === "cancelled") continue;
      const list = map.get(t.doctorId) ?? [];
      list.push(t);
      map.set(t.doctorId, list);
    }
    return [...map.entries()].map(([doctorId, list]) => ({
      doctorId,
      doctorName: list[0]?.doctor.name ?? "",
      active: list.sort((a, b) => a.number - b.number),
    }));
  }, [tokens]);

  return (
    <main className="flex min-h-screen flex-col bg-slate-100 p-6">
      <header className="mb-8 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-medical-500 to-medical-700 text-white shadow-lg">
            <HeartPulse className="h-7 w-7" />
          </div>
          <div>
            <h1 className="font-[family-name:var(--font-outfit)] text-2xl font-extrabold text-slate-900">
              Narayani Multispeciality Hospital
            </h1>
            <p className="text-sm text-slate-500">OPD Queue — waiting room display</p>
          </div>
        </div>
        <p className="text-sm text-slate-400">
          {now.toLocaleDateString("en-IN", {
            weekday: "long",
            day: "numeric",
            month: "long",
          })}{" "}
          · {now.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })}
        </p>
      </header>

      {byDoctor.length === 0 ? (
        <div className="flex flex-1 items-center justify-center">
          <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-16 text-center">
            <p className="text-3xl font-extrabold text-slate-300">No active queues right now</p>
            <p className="mt-2 text-slate-400">
              Tokens issued at the reception desk will appear here automatically.
            </p>
          </div>
        </div>
      ) : (
        <div className="grid flex-1 gap-6 lg:grid-cols-2">
          {byDoctor.map((group) => {
            const [serving, ...next] = group.active;
            return (
              <section
                key={group.doctorId}
                className="flex flex-col rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <header className="mb-5 flex items-center justify-between">
                  <div>
                    <p className="font-[family-name:var(--font-outfit)] text-xl font-extrabold text-slate-900">
                      {group.doctorName}
                    </p>
                  </div>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-500">
                    {group.active.length} in queue
                  </span>
                </header>

                <NowServing token={serving} />

                {next.length > 0 && (
                  <div className="mt-5">
                    <p className="mb-2 text-xs font-bold uppercase tracking-widest text-slate-400">
                      Up Next
                    </p>
                    <ol className="space-y-2">
                      {next.slice(0, 3).map((t) => (
                        <li
                          key={t.id}
                          className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3"
                        >
                          <span className="font-bold text-slate-700">
                            Tok-{String(t.number).padStart(2, "0")}
                          </span>
                          <span className="font-semibold text-slate-600">{t.patient.name}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                )}
              </section>
            );
          })}
        </div>
      )}

      <footer className="mt-6 text-center text-xs text-slate-400">
        Screen refreshes automatically · Narayani Hospital
      </footer>
    </main>
  );
}