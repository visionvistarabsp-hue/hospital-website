"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  CalendarCheck,
  Receipt,
  Stethoscope,
  NotebookPen,
  ClipboardList,
  Settings,
  LogOut,
  Menu,
  X,
  Mail,
  HeartPulse,
  Bell,
} from "lucide-react";
import { logoutAdmin } from "@/app/actions/auth";

const navItems = [
  { href: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/queue", label: "OPD Queue", icon: ClipboardList },
  { href: "/admin/patients", label: "Patients", icon: Users },
  { href: "/admin/appointments", label: "Appointments", icon: CalendarCheck },
  { href: "/admin/billing", label: "Billing & Invoices", icon: Receipt },
  { href: "/admin/opd", label: "OPD Register", icon: NotebookPen },
  { href: "/admin/prescriptions", label: "Prescriptions", icon: Stethoscope },
  { href: "/admin/contact", label: "Contact Messages", icon: Mail },
];

export default function AdminShell({
  adminName,
  children,
}: {
  adminName: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const handleLogout = async () => {
    await logoutAdmin();
  };

  const isActive = (href: string) => pathname?.startsWith(href);

  const SidebarContent = (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-2.5 px-5 py-5">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-medical-500 to-medical-700 text-white shadow-lg">
          <HeartPulse className="h-6 w-6" />
        </div>
        <div className="leading-tight">
          <p className="font-[family-name:var(--font-outfit)] text-sm font-bold text-white">
            Narayani Admin
          </p>
          <p className="text-[10px] uppercase tracking-widest text-medical-300">
            Hospital Panel
          </p>
        </div>
      </div>

      <nav className="mt-2 flex-1 space-y-1 px-3">
        {navItems.map((item) => {
          const active = isActive(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all ${
                active
                  ? "bg-gradient-to-r from-medical-500 to-medical-600 text-white shadow-lg shadow-medical-900/30"
                  : "text-medical-200/80 hover:bg-white/5 hover:text-white"
              }`}
            >
              <item.icon className="h-5 w-5" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-white/10 p-3">
        <Link
          href="/"
          className="mb-1 flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium text-medical-200/80 transition-colors hover:bg-white/5 hover:text-white"
        >
          <Settings className="h-5 w-5" />
          View Website
        </Link>
        <button
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-xl border border-heart-500/30 px-4 py-2.5 text-sm font-medium text-heart-300 transition-colors hover:bg-heart-500/10"
        >
          <LogOut className="h-5 w-5" />
          Logout
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-slate-100">
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 bg-gradient-to-b from-medical-950 to-medical-900 lg:block">
        {SidebarContent}
      </aside>

      {/* Mobile sidebar */}
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setOpen(false)} />
          <aside className="absolute inset-y-0 left-0 w-64 bg-gradient-to-b from-medical-950 to-medical-900">
            <button
              onClick={() => setOpen(false)}
              className="absolute right-4 top-4 text-white/70 hover:text-white"
            >
              <X className="h-6 w-6" />
            </button>
            {SidebarContent}
          </aside>
        </div>
      )}

      {/* Main */}
      <div className="flex flex-1 flex-col lg:pl-64">
        {/* Topbar */}
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-200 bg-white/80 px-4 py-3 backdrop-blur sm:px-6">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setOpen(true)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-600 lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div>
              <p className="text-sm font-bold text-slate-800 sm:text-base">
                {navItems.find((n) => isActive(n.href))?.label ?? "Dashboard"}
              </p>
              <p className="hidden text-xs text-slate-400 sm:block">
                Narayani Multispeciality Hospital
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="relative inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50">
              <Bell className="h-5 w-5" />
              <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-heart-500" />
            </button>
            <div className="flex items-center gap-3">
              <div className="hidden text-right sm:block">
                <p className="text-sm font-semibold text-slate-800">{adminName}</p>
                <p className="text-xs text-slate-400">Administrator</p>
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-medical-500 to-medical-700 text-sm font-bold text-white">
                {adminName?.charAt(0)?.toUpperCase() || "A"}
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
