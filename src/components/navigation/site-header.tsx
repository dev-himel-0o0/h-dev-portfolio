"use client";

import Link from "next/link";
import type { KeyboardEvent } from "react";
import { useEffect, useRef, useState } from "react";

type NavigationItem = {
  label: string;
  href: string;
};

type IndexItem = NavigationItem & {
  index: string;
};

const PRIMARY_NAVIGATION: readonly NavigationItem[] = [
  { label: "About", href: "/#about" },
  { label: "Work", href: "/#work" },
  { label: "Writing", href: "/#writing" },
  { label: "Contact", href: "/#contact" },
];

const INDEX_NAVIGATION: readonly IndexItem[] = [
  { index: "00", label: "Introduction", href: "/#hero" },
  { index: "01", label: "About", href: "/#about" },
  { index: "02", label: "Skills", href: "/#skills" },
  { index: "03", label: "Education", href: "/#education" },
  { index: "04", label: "Experience", href: "/#experience" },
  { index: "05", label: "Selected Work", href: "/#work" },
  { index: "06", label: "Engineering Philosophy", href: "/#philosophy" },
  { index: "07", label: "Writing", href: "/#writing" },
  { index: "08", label: "Video Résumé", href: "/#video-resume" },
  { index: "09", label: "Contact", href: "/#contact" },
];

const DIALOG_ID = "site-index-dialog";
const DIALOG_TITLE_ID = "site-index-title";
const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

export default function SiteHeader() {
  const [isIndexOpen, setIsIndexOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const restoreTriggerFocus = () => {
    triggerRef.current?.focus();
  };

  const openIndex = () => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) {
      return;
    }

    dialog.showModal();
    closeButtonRef.current?.focus();
    setIsIndexOpen(true);
  };

  const closeIndex = () => {
    const dialog = dialogRef.current;
    setIsIndexOpen(false);

    if (dialog?.open) {
      dialog.close();
    }

    restoreTriggerFocus();
  };

  const handleDialogKeyDown = (event: KeyboardEvent<HTMLDialogElement>) => {
    if (event.key !== "Tab") {
      return;
    }

    const dialog = dialogRef.current;
    if (!dialog) {
      return;
    }

    const focusableElements = Array.from(
      dialog.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
    ).filter((element) => element.getClientRects().length > 0);

    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    if (!firstElement || !lastElement) {
      return;
    }

    const activeElement = document.activeElement;
    const focusIsOutsideDialogContent =
      activeElement === dialog || !dialog.contains(activeElement);

    if (event.shiftKey) {
      if (activeElement === firstElement || focusIsOutsideDialogContent) {
        event.preventDefault();
        lastElement.focus();
      }
      return;
    }

    if (activeElement === lastElement || focusIsOutsideDialogContent) {
      event.preventDefault();
      firstElement.focus();
    }
  };

  useEffect(() => {
    if (!isIndexOpen) {
      return;
    }

    const { body, documentElement } = document;
    const previousBodyOverflow = body.style.overflow;
    const previousBodyPaddingRight = body.style.paddingRight;
    const previousDocumentOverflow = documentElement.style.overflow;
    const scrollbarWidth = window.innerWidth - documentElement.clientWidth;

    body.style.overflow = "hidden";
    documentElement.style.overflow = "hidden";

    if (scrollbarWidth > 0) {
      body.style.paddingRight = `${scrollbarWidth}px`;
    }

    return () => {
      body.style.overflow = previousBodyOverflow;
      body.style.paddingRight = previousBodyPaddingRight;
      documentElement.style.overflow = previousDocumentOverflow;
    };
  }, [isIndexOpen]);

  return (
    <>
      <header className="sticky top-0 z-40 h-14 w-full border-b border-border bg-background lg:h-16">
        <div className="mx-auto grid h-full w-full max-w-[1440px] grid-cols-[1fr_auto] items-center gap-4 px-[clamp(20px,4.2vw,64px)] lg:grid-cols-[1fr_auto_1fr] lg:gap-8">
          <Link
            href="/#hero"
            className="inline-flex min-h-11 items-center justify-self-start font-display text-[17px] leading-none font-bold tracking-[-0.02em] text-foreground underline-offset-4 transition-[text-decoration-thickness] duration-[180ms] ease-[cubic-bezier(0.2,0,0,1)] hover:underline hover:decoration-2 focus-visible:underline focus-visible:decoration-2 motion-reduce:transition-none"
          >
            SHAHADAT HIMEL
          </Link>

          <nav
            aria-label="Primary"
            className="hidden lg:block"
          >
            <ul className="flex items-center gap-8">
              {PRIMARY_NAVIGATION.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group inline-flex min-h-11 min-w-11 items-center justify-center font-sans text-sm leading-none font-medium text-secondary transition-colors duration-[180ms] ease-[cubic-bezier(0.2,0,0,1)] hover:text-foreground focus-visible:text-foreground motion-reduce:transition-none"
                  >
                    <span className="underline-offset-4 transition-[text-decoration-thickness] duration-[180ms] ease-[cubic-bezier(0.2,0,0,1)] group-hover:underline group-hover:decoration-2 group-focus-visible:underline group-focus-visible:decoration-2 motion-reduce:transition-none">
                      {item.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center justify-end">
            <button
              ref={triggerRef}
              type="button"
              aria-expanded={isIndexOpen}
              aria-controls={DIALOG_ID}
              aria-haspopup="dialog"
              onClick={openIndex}
              className={`inline-flex min-h-11 min-w-11 items-center justify-center px-2 font-sans text-sm leading-none font-medium transition duration-[120ms] ease-[cubic-bezier(0.2,0,0,1)] active:translate-y-px active:bg-surface-hover active:text-foreground motion-reduce:transition-none motion-reduce:active:translate-y-0 ${
                isIndexOpen
                  ? "text-foreground underline decoration-2 underline-offset-4"
                  : "text-secondary hover:text-foreground hover:underline hover:underline-offset-4 focus-visible:text-foreground focus-visible:underline focus-visible:underline-offset-4"
              }`}
            >
              Index
            </button>
          </div>
        </div>
      </header>

      <dialog
        ref={dialogRef}
        id={DIALOG_ID}
        role="dialog"
        aria-modal="true"
        aria-labelledby={DIALOG_TITLE_ID}
        tabIndex={-1}
        onClose={() => {
          setIsIndexOpen(false);
          restoreTriggerFocus();
        }}
        onCancel={(event) => {
          event.preventDefault();
          closeIndex();
        }}
        onKeyDown={handleDialogKeyDown}
        className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto overscroll-contain border-0 bg-background p-0 text-foreground transition-opacity duration-[180ms] ease-[cubic-bezier(0.2,0,0,1)] backdrop:bg-background open:block motion-reduce:transition-none starting:opacity-0"
      >
        <div className="mx-auto w-full max-w-[1440px] px-[clamp(20px,4.2vw,64px)] py-6 md:py-8">
          <div className="border-b border-foreground pb-6 md:pb-8">
            <div className="flex items-center justify-between gap-4">
              <p className="font-mono text-xs leading-none font-medium tracking-[0.09em] text-secondary uppercase">
                Index
              </p>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeIndex}
                className="inline-flex min-h-11 items-center justify-center gap-2 border border-foreground bg-background px-4 font-sans text-sm leading-none font-semibold text-foreground transition duration-[120ms] ease-[cubic-bezier(0.2,0,0,1)] hover:bg-surface-hover active:translate-y-px motion-reduce:transition-none motion-reduce:active:translate-y-0"
              >
                <span>Close</span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 16 16"
                  className="h-3.5 w-3.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="square"
                >
                  <path d="M3 3l10 10M13 3L3 13" />
                </svg>
              </button>
            </div>

            <h2
              id={DIALOG_TITLE_ID}
              className="mt-4 font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.94] font-bold tracking-[-0.03em] text-foreground"
            >
              Contents
            </h2>
          </div>

          <nav
            aria-label="Index contents"
            className="mt-2 md:mt-4"
          >
            <ol className="divide-y divide-border border-b border-border">
              {INDEX_NAVIGATION.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={closeIndex}
                    className="group grid min-h-14 grid-cols-[2rem_minmax(0,1fr)_auto] items-center gap-x-3 py-3 transition-colors duration-[180ms] ease-[cubic-bezier(0.2,0,0,1)] hover:bg-surface-hover focus-visible:bg-surface-hover active:bg-surface-hover motion-reduce:transition-none md:min-h-16 md:grid-cols-[3.5rem_minmax(0,1fr)_auto] md:gap-x-5"
                  >
                    <span className="font-mono text-xs leading-none font-medium tracking-[0.09em] text-secondary tabular-nums">
                      {item.index}
                    </span>
                    <span className="font-display text-[clamp(1.5rem,2.4vw,2.25rem)] leading-[1.05] font-bold tracking-[-0.025em] text-foreground underline decoration-1 underline-offset-4 transition-[text-decoration-thickness] duration-[180ms] ease-[cubic-bezier(0.2,0,0,1)] group-hover:decoration-2 group-focus-visible:decoration-2 motion-reduce:transition-none">
                      {item.label}
                    </span>
                    <span
                      aria-hidden="true"
                      className="font-mono text-sm leading-none text-secondary transition-[translate,color] duration-[180ms] ease-[cubic-bezier(0.2,0,0,1)] group-hover:translate-x-0.75 group-hover:text-foreground group-focus-visible:translate-x-0.75 group-focus-visible:text-foreground motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-focus-visible:translate-x-0"
                    >
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          </nav>
        </div>
      </dialog>
    </>
  );
}
