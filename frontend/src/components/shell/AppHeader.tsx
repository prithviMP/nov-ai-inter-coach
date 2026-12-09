"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import clsx from "clsx";
import { Icon } from "@/components/ui/Icon";

const NAV = [
  { href: "/", label: "Overview" },
  { href: "/practice", label: "Practice" },
  { href: "/interviews", label: "My Interviews" },
  { href: "/bookmarks", label: "Bookmarks" },
  { href: "/performance", label: "Performance" },
];

function isActive(pathname: string, href: string): boolean {
  if (href === "/") {
    return pathname === "/";
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function AppHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="border-b border-border-subtle bg-surface px-gutter-lg lg:px-gutter-xl">
        <div className="mx-auto flex h-20 max-w-[1280px] items-center justify-between gap-gutter-md">
          <div className="flex items-center gap-gutter-xl">
            <button
              type="button"
              aria-label="Open navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface-card text-on-surface-muted hover:text-on-surface md:hidden"
              onClick={() => setOpen(true)}
            >
              <Icon name="menu" className="text-[20px]" />
            </button>

            <Link href="/" className="flex shrink-0 items-center gap-2.5" aria-label="PrepAI Home">
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
                <defs>
                  <linearGradient id="goldMark" x1="0" y1="0" x2="28" y2="28" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#F7CE7D" />
                    <stop offset="100%" stopColor="#B97B1D" />
                  </linearGradient>
                </defs>
                <path
                  d="M5 4H14C19.5228 4 24 8.47715 24 14C24 19.5228 19.5228 24 14 24H5V4Z"
                  fill="url(#goldMark)"
                />
                <path d="M11 4L17 14L11 24H5V4H11Z" fill="#0A0A0D" fillOpacity="0.45" />
              </svg>
              <span className="hidden font-label text-label-lg text-on-surface sm:inline">PrepAI</span>
            </Link>

            <nav aria-label="Main navigation" className="hidden items-center gap-gutter-lg md:flex">
              {NAV.map((item) => {
                const active = isActive(pathname, item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={clsx(
                      "border-b-2 py-1.5 font-label text-label-lg transition-colors duration-state-change",
                      active
                        ? "border-on-surface text-on-surface"
                        : "border-transparent text-on-surface-muted hover:text-on-surface",
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="flex shrink-0 items-center gap-gutter-sm">
            <Link
              href="/practice"
              aria-label="New practice session"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface-card text-on-surface-muted transition-colors hover:bg-surface-elevated hover:text-on-surface"
            >
              <Icon name="add" className="text-[20px]" />
            </Link>
            <div className="inline-flex items-center gap-2.5 rounded-full border border-border bg-surface-card py-1.5 pl-1.5 pr-3.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary-container font-label text-label-sm text-on-primary-container">
                G
              </span>
              <span className="hidden font-label text-label-md text-on-surface sm:inline">Guest</span>
            </div>
          </div>
        </div>
      </header>

      {open ? (
        <div className="fixed inset-0 z-50 md:hidden" role="dialog" aria-modal="true" aria-label="Navigation menu">
          <button
            type="button"
            className="absolute inset-0 bg-black/60"
            aria-label="Close navigation menu"
            onClick={() => setOpen(false)}
          />
          <nav className="relative flex min-h-screen w-64 max-w-full flex-col gap-gutter-md border-r border-border bg-surface-secondary p-gutter-lg">
            <div className="mb-2 flex items-center justify-between">
              <span className="font-label text-label-lg text-on-surface">PrepAI</span>
              <button
                type="button"
                aria-label="Close"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border text-on-surface-muted"
                onClick={() => setOpen(false)}
              >
                <Icon name="close" className="text-[18px]" />
              </button>
            </div>
            {NAV.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={clsx(
                    "rounded px-3 py-2 font-label text-label-lg",
                    active
                      ? "bg-surface-elevated text-on-surface"
                      : "text-on-surface-muted hover:text-on-surface",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      ) : null}
    </>
  );
}
