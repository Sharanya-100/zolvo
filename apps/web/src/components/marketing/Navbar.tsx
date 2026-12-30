"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Show, UserButton } from "@clerk/nextjs";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import type { ProductSlug } from "@zolvo/payroll-types";
import BrandLogo from "@/components/BrandLogo";
import ProductPreviewSvg from "@/components/marketing/ProductPreviewSvg";
import { SUITE_PRODUCTS } from "@/lib/marketing-data";

const STATIC_LINKS = [
  { label: "Compliance", href: "/#compliance" },
  { label: "Compare", href: "/#compare" },
  { label: "Pricing", href: "/#pricing" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [activeProduct, setActiveProduct] = useState<ProductSlug>("payroll");

  const lastScrollYRef = useRef(0);
  const closeTimerRef = useRef<number | null>(null);
  const dropdownContainerRef = useRef<HTMLLIElement>(null);

  const selectedInfo = SUITE_PRODUCTS.find((p) => p.slug === activeProduct) ?? SUITE_PRODUCTS[0]!;

  useEffect(() => {
    const onScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 48);

      if (currentY < 48 || productsOpen || mobileOpen) {
        setHidden(false);
      } else if (currentY > lastScrollYRef.current + 6 && currentY > 80) {
        setHidden(true);
      } else if (currentY < lastScrollYRef.current - 4) {
        setHidden(false);
      }

      lastScrollYRef.current = currentY;
    };

    lastScrollYRef.current = window.scrollY;
    setScrolled(window.scrollY > 48);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [productsOpen, mobileOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setProductsOpen(false);
        setMobileOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (
        dropdownContainerRef.current &&
        !dropdownContainerRef.current.contains(e.target as Node)
      ) {
        setProductsOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onClickOutside);
      if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    };
  }, []);

  const openDropdown = () => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setProductsOpen(true);
  };

  const scheduleCloseDropdown = () => {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    closeTimerRef.current = window.setTimeout(() => {
      setProductsOpen(false);
    }, 120);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4 pointer-events-none transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] ${
        hidden ? "-translate-y-[130%]" : "translate-y-0"
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className={`pointer-events-auto relative mx-auto flex items-center justify-between gap-4 transition-[max-width,background-color,border-color,padding] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] ${
          scrolled
            ? "max-w-4xl rounded-full border border-[var(--border-strong)] bg-[var(--bg-glass)] px-4 py-2 backdrop-blur-md"
            : "max-w-7xl rounded-full border border-transparent bg-transparent px-2 py-2"
        }`}
      >
        <Link
          href="/"
          aria-label="Zolvo home"
          className="inline-flex shrink-0 items-center gap-2 rounded-full pr-1"
        >
          {scrolled ? (
            <>
              <BrandLogo variant="icon" height={26} />
              <span className="text-sm font-semibold tracking-tight text-[var(--fg)]">zolvo</span>
            </>
          ) : (
            <BrandLogo variant="wordmark" height={30} />
          )}
        </Link>

        <ul className="hidden md:flex items-center gap-1 lg:gap-2">
          <li
            ref={dropdownContainerRef}
            className="relative"
            onMouseEnter={openDropdown}
            onMouseLeave={scheduleCloseDropdown}
          >
            <button
              type="button"
              aria-expanded={productsOpen}
              aria-haspopup="true"
              onClick={() => setProductsOpen((prev) => !prev)}
              className="inline-flex items-center gap-1 rounded-full px-3 py-2 text-sm font-medium text-[var(--fg-muted)] transition-colors duration-150 hover:text-[var(--fg)] cursor-pointer"
            >
              Products
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  productsOpen ? "rotate-180" : "rotate-0"
                }`}
                aria-hidden="true"
              />
            </button>

            {productsOpen && (
              <div
                role="menu"
                aria-label="Zolvo products"
                className="fixed left-1/2 top-[68px] z-50 w-[720px] max-w-[calc(100vw-2rem)] -translate-x-1/2 rounded-2xl border border-[var(--border-strong)] bg-white p-4"
                style={{ boxShadow: "0 20px 50px -20px rgba(10, 10, 10, 0.16)" }}
              >
                <div className="grid grid-cols-12 gap-4">
                  <div className="col-span-6 space-y-1">
                    {SUITE_PRODUCTS.map((prod) => {
                      const isActive = prod.slug === activeProduct;
                      return (
                        <Link
                          key={prod.slug}
                          href={prod.href}
                          role="menuitem"
                          onMouseEnter={() => setActiveProduct(prod.slug)}
                          onFocus={() => setActiveProduct(prod.slug)}
                          onClick={() => setProductsOpen(false)}
                          className={`group flex items-center justify-between gap-3 rounded-xl px-3.5 py-3 transition-colors duration-150 ${
                            isActive ? "bg-[var(--bg-elevated)]" : "hover:bg-[var(--bg-elevated)]"
                          }`}
                        >
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-[#0A0A0A]">{prod.name}</p>
                            <p className="mt-0.5 text-xs leading-snug text-[var(--fg-muted)]">
                              {prod.tagline}
                            </p>
                          </div>
                          <ArrowRight
                            className={`h-4 w-4 shrink-0 transition-[transform,color] duration-150 ${
                              isActive
                                ? "translate-x-0.5 text-[var(--accent-deep)]"
                                : "text-zinc-400 group-hover:translate-x-0.5 group-hover:text-[var(--accent-deep)]"
                            }`}
                            aria-hidden="true"
                          />
                        </Link>
                      );
                    })}
                  </div>

                  <div className="col-span-6 flex flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-4">
                    <ProductPreviewSvg slug={selectedInfo.slug} />
                    <div className="mt-3">
                      <p className="text-sm font-semibold text-[#0A0A0A]">{selectedInfo.name}</p>
                      <p className="mt-0.5 text-xs text-[var(--fg-muted)]">
                        {selectedInfo.summary}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </li>

          {STATIC_LINKS.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="rounded-full px-3 py-2 text-sm font-medium text-[var(--fg-muted)] transition-colors duration-150 hover:text-[var(--fg)]"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <Show when="signed-out">
            <Link
              href="/login"
              className="hidden sm:inline-flex rounded-full px-3.5 py-2 text-sm font-medium text-[var(--fg)] transition-colors duration-150 hover:text-[var(--accent-deep)]"
            >
              Log in
            </Link>

            <Link
              href="/signup"
              className="btn-primary !py-2.5 !px-4 !text-sm hidden sm:inline-flex"
            >
              Start Payroll
            </Link>
          </Show>

          <Show when="signed-in">
            <Link
              href="/dashboard"
              className="hidden sm:inline-flex rounded-full px-3.5 py-2 text-sm font-medium text-[var(--fg)] transition-colors duration-150 hover:text-[var(--accent-deep)]"
            >
              Dashboard
            </Link>
            <div className="hidden sm:inline-flex items-center">
              <UserButton />
            </div>
          </Show>

          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-strong)] bg-white text-[var(--fg)] md:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div
          className="pointer-events-auto mx-auto mt-2 max-w-sm rounded-2xl border border-[var(--border-strong)] bg-white p-4 md:hidden"
          role="dialog"
          aria-label="Mobile navigation"
          style={{ boxShadow: "0 16px 40px -16px rgba(10, 10, 10, 0.14)" }}
        >
          <p className="px-3 pb-1.5 text-xs font-medium text-[var(--fg-muted)]">Products</p>
          <ul className="flex flex-col gap-0.5">
            {SUITE_PRODUCTS.map((prod) => (
              <li key={prod.slug}>
                <Link
                  href={prod.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between rounded-xl px-3 py-2 text-sm font-medium text-[#0A0A0A] hover:bg-[var(--bg-subtle)]"
                >
                  <span>{prod.name}</span>
                  <ArrowRight className="h-4 w-4 text-zinc-400" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>

          <div className="my-2 border-t border-[var(--border)]" />

          <ul className="flex flex-col gap-0.5">
            {STATIC_LINKS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-xl px-3 py-2 text-sm font-medium text-[var(--fg)] hover:bg-[var(--bg-subtle)]"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-4 flex flex-col gap-2 border-t border-[var(--border)] pt-4">
            <Show when="signed-out">
              <Link
                href="/login"
                onClick={() => setMobileOpen(false)}
                className="btn-secondary w-full"
              >
                Log in
              </Link>
              <Link
                href="/signup"
                onClick={() => setMobileOpen(false)}
                className="btn-primary w-full"
              >
                Start Payroll
              </Link>
            </Show>

            <Show when="signed-in">
              <div className="flex items-center justify-between gap-3 px-1">
                <Link
                  href="/dashboard"
                  onClick={() => setMobileOpen(false)}
                  className="btn-primary flex-1"
                >
                  Dashboard
                </Link>
                <UserButton />
              </div>
            </Show>
          </div>
        </div>
      )}
    </header>
  );
}
