'use client';

import Link from "next/link";
import { useState, useTransition } from "react";

import { signOut } from "@/app/actions/auth";

interface SidebarProps {
  children: React.ReactNode;
  reviewBadge?: React.ReactNode;
  user: { email: string; id: string } | null;
}

function truncateEmail(email: string): string {
  if (email.length <= 24) {
    return email;
  }

  return `${email.slice(0, 21)}...`;
}

export function Sidebar({ children, reviewBadge, user }: SidebarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isPending, startTransition] = useTransition();

  function handleSignOut() {
    startTransition(async () => {
      await signOut();
    });
  }

  return (
    <>
      <button
        type="button"
        className="fixed left-4 top-4 z-40 rounded-md border border-slate-600 bg-slate-800 px-3 py-2 text-sm text-slate-100 shadow md:hidden"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-controls="main-sidebar"
      >
        {isOpen ? "Cerrar menú" : "Abrir menú"}
      </button>

      <aside
        id="main-sidebar"
        className={`fixed inset-y-0 left-0 z-30 w-72 border-r border-slate-700 bg-slate-800 p-5 shadow-xl transition-transform duration-300 md:static md:translate-x-0 md:shadow-none ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-full flex-col">
          <div className="mb-5 border-b border-slate-700 pb-4">
            <h2 className="text-lg font-bold text-slate-100">DevLearn</h2>
            <p className="mt-1 text-xs text-slate-400">Navegación principal</p>
          </div>

          <div className="min-h-0 flex-1 overflow-y-auto space-y-4">
            {reviewBadge ? <div>{reviewBadge}</div> : null}

            <nav aria-label="Navegación lateral">
              {children}
            </nav>
          </div>

          <div className="mt-5 border-t border-slate-700 pt-4">
            {user ? (
              <div className="space-y-3">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Sesión</p>
                  <p className="mt-1 truncate text-sm text-slate-200" title={user.email}>
                    {truncateEmail(user.email)}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleSignOut}
                  disabled={isPending}
                  className="w-full rounded-lg border border-slate-600 px-3 py-2 text-sm font-medium text-slate-100 transition-colors hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isPending ? "Cerrando sesión..." : "Cerrar sesión"}
                </button>
              </div>
            ) : (
              <Link
                href="/auth/login"
                className="block rounded-lg border border-slate-600 px-3 py-2 text-center text-sm font-medium text-slate-100 transition-colors hover:bg-slate-700"
              >
                Iniciar sesión
              </Link>
            )}
          </div>
        </div>
      </aside>
    </>
  );
}
