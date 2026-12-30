import "@testing-library/jest-dom/vitest";
import type { ReactNode } from "react";
import { vi } from "vitest";

vi.mock("@clerk/nextjs", () => ({
  ClerkProvider: ({ children }: { children: ReactNode }) => children,
  Show: ({
    when,
    children,
    fallback = null,
  }: {
    when: string | ((...args: unknown[]) => boolean);
    children: ReactNode;
    fallback?: ReactNode;
  }) => (when === "signed-out" ? children : fallback),
  UserButton: () => null,
  SignIn: () => null,
  SignUp: () => null,
}));

if (typeof window !== "undefined" && typeof window.matchMedia !== "function") {
  Object.defineProperty(window, "matchMedia", {
    writable: true,
    value: (query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    }),
  });
}
