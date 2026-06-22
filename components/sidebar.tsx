'use client';

import Link from "next/link";
import { useState, useTransition } from "react";
import { Menu, X, ChevronLeft, LogOut, LogIn } from "lucide-react";

import { signOut } from "@/app/actions/auth";

interface SidebarProps {
  children: React.ReactNode;
  reviewBadge?: React.ReactNode;
  topLinks?: React.ReactNode;
  user: { email: string; id: string } | null;
}

function truncateEmail(email: string): string {
  if (email.length <= 24) {
    return email;
  }

  return `${email.slice(0, 21)}...`;
}

export function Sidebar({ children, reviewBadge, topLinks, user }: SidebarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isPending, startTransition] = useTransition();

  function handleSignOut() {
    startTransition(async () => {
      await signOut();
    });
  }

  return (
    <>
      {/* Mobile toggle */}
      <button
        type="button"
        className="fixed left-4 top-4 z-40 flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700/60 bg-slate-900/80 backdrop-blur-md text-slate-200 shadow-lg transition-all duration-300 hover:bg-slate-800 hover:text-slate-100 active:scale-95 md:hidden"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-controls="main-sidebar"
        aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
      >
        {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      <aside
        id="main-sidebar"
        className={`fixed inset-y-0 left-0 z-30 border-r border-slate-850 bg-slate-950/65 backdrop-blur-md shadow-2xl transition-all duration-300 md:static md:shadow-none ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } md:translate-x-0 ${isCollapsed ? "md:w-14" : "w-72"}`}
      >
        <div className="flex h-full flex-col">
          {/* Header */}
          <div className={`flex items-center border-b border-slate-850 ${isCollapsed ? "justify-center py-4" : "mb-5 justify-between pb-4 pt-5 px-5"}`}>
            {!isCollapsed && (
              <div>
                <h2 className="text-lg font-extrabold tracking-tight text-slate-100 bg-gradient-to-r from-cyan-400 to-cyan-250 bg-clip-text text-transparent">DevLearn</h2>
                <p className="mt-1 text-xs text-slate-500 font-medium">Navegación principal</p>
              </div>
            )}

            {/* Desktop collapse button */}
            <button
              type="button"
              onClick={() => setIsCollapsed((prev) => !prev)}
              className="hidden rounded-lg p-2 text-slate-400 transition-all hover:bg-slate-900/60 hover:text-slate-200 md:flex border border-transparent hover:border-slate-800"
              aria-label={isCollapsed ? "Expandir sidebar" : "Colapsar sidebar"}
              title={isCollapsed ? "Expandir sidebar" : "Colapsar sidebar"}
            >
              <ChevronLeft className={`h-4 w-4 transition-transform duration-300 ${isCollapsed ? "rotate-180" : ""}`} />
            </button>
          </div>

          {/* Content — hidden when collapsed */}
          {!isCollapsed && (
            <div className="min-h-0 flex-1 overflow-y-auto space-y-4 px-5 pb-4">
              {reviewBadge ? <div>{reviewBadge}</div> : null}

              <nav aria-label="Navegación lateral" className="space-y-3">
                {topLinks ? <div>{topLinks}</div> : null}
                {children}
              </nav>
            </div>
          )}

          {/* Footer */}
          {!isCollapsed && (
            <div className="mt-auto border-t border-slate-850 px-5 py-5 bg-slate-950/20">
              {user ? (
                <div className="space-y-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Sesión</p>
                    <p className="mt-1 truncate text-sm text-slate-350 font-medium" title={user.email}>
                      {truncateEmail(user.email)}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleSignOut}
                    disabled={isPending}
                    className="flex w-full items-center justify-center gap-2 rounded-lg border border-slate-800 bg-slate-900/40 px-3 py-2 text-sm font-semibold text-slate-200 transition-all duration-300 hover:bg-slate-900 hover:text-white hover:border-slate-700 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <LogOut className="h-4 w-4 shrink-0 text-slate-400" />
                    <span>{isPending ? "Cerrando..." : "Cerrar sesión"}</span>
                  </button>
                </div>
              ) : (
                <Link
                  href="/auth/login"
                  className="flex w-full items-center justify-center gap-2 rounded-lg border border-slate-800 bg-slate-900/40 px-3 py-2 text-center text-sm font-semibold text-slate-200 transition-all duration-300 hover:bg-slate-900 hover:text-white hover:border-slate-700 active:scale-[0.98]"
                >
                  <LogIn className="h-4 w-4 shrink-0 text-slate-400" />
                  <span>Iniciar sesión</span>
                </Link>
              )}
            </div>
          )}
        </div>
      </aside>
    </>
  );
}
