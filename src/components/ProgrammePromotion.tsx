"use client";

import { PUBLIC_PATHS } from "@/lib/routes";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import {
  ArrowUpRight,
  BookOpen,
  GraduationCap,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { AL_2027 as CAMPAIGN } from "@/lib/programmes";
import Link from "next/link";
import { SITE } from "@/lib/site";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const SESSION_KEY = "sayuru:2027-al-promotion:v1";
const OPEN_DELAY_MS = 4000;
const PUBLIC_ROUTES = new Set<string>(PUBLIC_PATHS);

export function ProgrammePromotion() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const isPublic = PUBLIC_ROUTES.has(pathname);

  function changeOpen(nextOpen: boolean) {
    if (nextOpen) {
      try {
        sessionStorage.setItem(SESSION_KEY, "shown");
      } catch {
        /* Storage may be disabled. */
      }
    }
    setOpen(nextOpen);
  }

  useEffect(() => {
    if (!isPublic) {
      setOpen(false);
      return;
    }
    try {
      if (sessionStorage.getItem(SESSION_KEY) === "shown") return;
    } catch {
      // The promotion still works when browser storage is unavailable.
    }

    let timer: ReturnType<typeof setTimeout>;
    function showWhenAvailable() {
      try {
        if (sessionStorage.getItem(SESSION_KEY) === "shown") return;
      } catch {
        /* Continue without storage. */
      }
      const active = document.activeElement;
      const editing =
        active instanceof HTMLElement &&
        active.matches("input, textarea, select, [contenteditable=true]");
      const anotherDialog = document.querySelector(
        '[data-slot="dialog-content"][data-state="open"]',
      );
      if (document.visibilityState !== "visible" || editing || anotherDialog) {
        timer = setTimeout(showWhenAvailable, 1000);
        return;
      }
      try {
        sessionStorage.setItem(SESSION_KEY, "shown");
      } catch {
        // Storage restrictions must not interrupt the page.
      }
      setOpen(true);
    }

    timer = setTimeout(showWhenAvailable, OPEN_DELAY_MS);
    return () => clearTimeout(timer);
  }, [isPublic, pathname]);

  if (!isPublic) return null;

  return (
    <Dialog open={open} onOpenChange={changeOpen}>
      <DialogTrigger asChild>
        <button
          type="button"
          aria-label="Open 2027 A/L ICT enrolment details"
          className="fixed bottom-4 left-4 z-[60] inline-flex items-center gap-2 rounded-full border border-white/30 bg-blue-600 px-4 py-3 text-xs font-bold text-white shadow-lg shadow-blue-900/20 transition-colors hover:bg-blue-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 sm:bottom-5 sm:left-5 sm:text-sm"
        >
          <Sparkles className="h-4 w-4" aria-hidden="true" />
          2027 A/L · Enrolment open
        </button>
      </DialogTrigger>
      <DialogContent
        data-lenis-prevent
        overlayClassName="z-[210]"
        className="z-[220] max-h-[90svh] gap-0 overflow-hidden border-blue-400/30 bg-blue-600 p-0 text-white sm:max-w-3xl [&>button]:z-10 [&>button]:bg-white/95 [&>button]:p-1.5 [&>button]:text-blue-700 [&>button]:opacity-100 [&>button]:focus-visible:ring-2 [&>button]:focus-visible:ring-white [&>button]:focus-visible:ring-offset-2 [&>button]:focus-visible:ring-offset-blue-600"
      >
        <div
          data-lenis-prevent
          className="max-h-[90svh] overflow-y-auto overscroll-contain rounded-2xl bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-800"
        >
          <a
            href={CAMPAIGN.registrationUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="group relative block p-5 pt-6 outline-offset-[-4px] focus-visible:outline-2 focus-visible:outline-white sm:p-8"
          >
            <div className="grid items-center gap-4 sm:grid-cols-[1.1fr_0.9fr] sm:gap-6">
              <div className="min-w-0">
                <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/25 bg-blue-950/25 px-3 py-1.5 text-[10px] font-bold tracking-widest text-white sm:text-xs">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
                  ENROLMENT OPEN
                </span>
                <DialogTitle className="text-white">
                  <span className="block text-[70px] font-extrabold leading-none tracking-tighter sm:text-[100px]">
                    2027
                  </span>
                  <span className="mt-1 block text-3xl font-bold tracking-tight sm:text-[40px]">
                    A/L ICT
                  </span>
                  <span className="mt-2 block text-sm font-medium tracking-wide text-blue-50">
                    Online classes · Sri Lanka
                  </span>
                </DialogTitle>
                <DialogDescription
                  lang="si"
                  className="mt-4 max-w-sm text-sm leading-7 text-white"
                >
                  2027 උසස් පෙළ ICT සඳහා සයුරු අමරසිංහ සමඟ දැන් එක්වන්න.
                </DialogDescription>
                <div className="mt-4 flex flex-wrap gap-2 text-[11px] font-semibold text-white">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-blue-950/20 px-2.5 py-1.5">
                    <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                    Theory &amp; revision
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-blue-950/20 px-2.5 py-1.5">
                    <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                    Past-paper practice
                  </span>
                </div>
              </div>
              <div className="relative mx-auto w-full max-w-[270px] overflow-hidden rounded-2xl border border-white/20 bg-white/10 sm:max-w-none">
                <picture className="block h-[150px] sm:h-[300px]">
                  <source
                    type="image/avif"
                    srcSet="/images/sayuru-amarasinghe-480.avif 480w, /images/sayuru-amarasinghe-768.avif 768w"
                    sizes="(min-width: 640px) 290px, 270px"
                  />
                  <img
                    src="/images/sayuru-amarasinghe-480.webp"
                    srcSet="/images/sayuru-amarasinghe-480.webp 480w, /images/sayuru-amarasinghe-768.webp 768w"
                    sizes="(min-width: 640px) 290px, 270px"
                    width={1024}
                    height={1536}
                    alt="Sayuru Amarasinghe in his graduation cap and gown"
                    decoding="async"
                    className="h-full w-full object-cover object-top"
                    draggable={false}
                  />
                </picture>
                <div className="relative border-t border-white/15 bg-blue-950/50 px-4 py-3">
                  <p className="text-sm font-bold text-white">{SITE.name}</p>
                  {SITE.qualifications.map((qualification) => (
                    <p key={qualification} className="mt-1 text-[10px] leading-4 text-white">
                      {qualification}
                    </p>
                  ))}
                </div>
              </div>
            </div>
            <div className="mt-4 flex flex-col gap-4 border-t border-white/20 pt-4 sm:mt-5 sm:pt-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs leading-5 text-white">
                Contact us for the timetable,
                <br className="hidden sm:block" /> fees and joining
                instructions.
              </p>
              <span className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-blue-700 shadow-lg shadow-blue-950/10 transition-colors group-hover:bg-blue-50">
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Enrol for 2027 on WhatsApp
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>
          </a>
          <div className="border-t border-white/15 bg-blue-950/20 px-5 py-2 text-center sm:px-8 sm:py-3">
            <Link
              href={CAMPAIGN.detailsUrl}
              onClick={() => setOpen(false)}
              className="rounded text-xs font-semibold text-white underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Explore 2027 A/L ICT class details
            </Link>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
