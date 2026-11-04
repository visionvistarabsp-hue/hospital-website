import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function ContactMessagesPage() {
  const messages = await prisma.contactMessage.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-[family-name:var(--font-outfit)] text-2xl font-extrabold text-slate-900">
          Contact Messages
        </h1>
        <p className="text-sm text-slate-500">
          Messages submitted from the website contact form.
        </p>
      </div>

      {messages.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-slate-500">
          No messages yet.
        </div>
      ) : (
        <div className="space-y-4">
          {messages.map((m) => (
            <div key={m.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-semibold text-slate-900">{m.name}</p>
                <p className="text-xs text-slate-400">
                  {new Date(m.createdAt).toLocaleString()}
                </p>
              </div>
              <p className="mt-1 text-sm text-slate-600">
                {m.phone} {m.email ? `· ${m.email}` : ""}
              </p>
              <p className="mt-3 whitespace-pre-wrap text-sm text-slate-700">{m.message}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}