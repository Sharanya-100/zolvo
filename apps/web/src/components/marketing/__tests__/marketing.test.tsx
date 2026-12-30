import { afterEach, describe, expect, it, vi } from "vitest";
import { act, fireEvent, render, screen } from "@testing-library/react";
import PayrollBentoSection from "../PayrollBentoSection";
import WaitlistForm from "../WaitlistForm";
import Accordion from "@/components/annnimate/Accordion";
import BrandLogo from "@/components/BrandLogo";
import Navbar from "../Navbar";
import Footer from "../Footer";
import ZolvoLoader, { resetZolvoLoaderForTest } from "../ZolvoLoader";

describe("PayrollBentoSection", () => {
  it("switches tabs cleanly and supports keyboard slide-to-confirm", () => {
    render(<PayrollBentoSection />);

    expect(screen.getByText(/December 2026 Pay Run/i)).toBeInTheDocument();

    const slideBtn = screen.getByRole("button", { name: /Slide to approve demo pay run/i });
    fireEvent.keyDown(slideBtn, { key: "Enter" });
    expect(screen.getByText(/Approved · bank & PF files ready/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("tab", { name: /CTC Calculator/i }));
    expect(screen.getByText(/Monthly Pay Breakup/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("tab", { name: /Portal Exports/i }));
    expect(screen.getByText(/ZOLVO_ECR_2026_12\.txt/i)).toBeInTheDocument();
  });
});

describe("WaitlistForm", () => {
  it("validates email input and records local confirmation", () => {
    render(<WaitlistForm productName="Zolvo GST" />);

    const submitBtn = screen.getByRole("button", { name: /Notify me/i });
    fireEvent.click(submitBtn);
    expect(screen.getByRole("alert")).toHaveTextContent(/valid email/i);

    const input = screen.getByPlaceholderText("you@company.in");
    fireEvent.change(input, { target: { value: "owner@zolvodemo.in" } });
    fireEvent.click(submitBtn);

    expect(screen.getByRole("status")).toHaveTextContent(/preview list for Zolvo GST/i);
  });
});

describe("Accordion", () => {
  it("collapses the previously open item when another item is clicked", () => {
    render(
      <Accordion
        items={[
          { question: "First question", answer: "First answer" },
          { question: "Second question", answer: "Second answer" },
        ]}
        defaultOpenIndex={0}
      />,
    );

    const q1 = screen.getByRole("button", { name: "First question" });
    const q2 = screen.getByRole("button", { name: "Second question" });
    expect(q1).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText("First answer").closest("[role='region']")).not.toHaveAttribute(
      "hidden",
    );

    fireEvent.click(q2);
    expect(q1).toHaveAttribute("aria-expanded", "false");
    expect(q2).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText("First answer").closest("[role='region']")).toHaveAttribute("hidden");
    expect(screen.getByText("Second answer").closest("[role='region']")).not.toHaveAttribute(
      "hidden",
    );
  });
});

describe("BrandLogo", () => {
  it("renders transparent SVG Zolvo logo using #1F9D66 -> #3ECF8E without opaque rects", () => {
    const { container } = render(<BrandLogo product="Payroll" height={32} />);
    expect(screen.getByLabelText("Zolvo Payroll")).toBeInTheDocument();
    expect(container.querySelector("rect")).toBeNull();
    expect(container.innerHTML).toContain("#3ECF8E");
    expect(container.innerHTML).toContain("#1F9D66");
  });
});

describe("Navbar", () => {
  it("renders signed-out Clerk auth links to /login and /signup", () => {
    render(<Navbar />);

    expect(screen.getByRole("link", { name: "Log in" })).toHaveAttribute("href", "/login");
    expect(screen.getByRole("link", { name: "Start Payroll" })).toHaveAttribute("href", "/signup");
  });

  it("opens the Products mega-dropdown and swaps preview on hover", () => {
    render(<Navbar />);

    const trigger = screen.getByRole("button", { name: /Products/i });
    fireEvent.click(trigger);

    const menu = screen.getByRole("menu", { name: /Zolvo products/i });
    expect(menu).toBeInTheDocument();
    expect(screen.getByRole("menuitem", { name: /Zolvo Payroll/i })).toHaveAttribute(
      "href",
      "/products/payroll",
    );

    const gstLink = screen.getByRole("menuitem", { name: /Zolvo GST/i });
    fireEvent.mouseEnter(gstLink);
    expect(menu).toHaveTextContent(/Spot purchase mismatches/i);
  });
});

describe("Footer", () => {
  it("shows only copyright and sample note without font credit or replay button", () => {
    render(<Footer />);
    expect(screen.getByText(/© 2026 Zolvo\. All Rights Reserved\./i)).toBeInTheDocument();
    expect(screen.getByText(/Sample numbers shown are for preview only\./i)).toBeInTheDocument();
    expect(screen.queryByText(/Google Sans/i)).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /Replay intro/i })).not.toBeInTheDocument();
  });
});

describe("ZolvoLoader", () => {
  afterEach(() => {
    vi.useRealTimers();
    resetZolvoLoaderForTest();
  });

  it("renders Zolvo branding, applies exit state at 2700ms, and unmounts at 3350ms", () => {
    vi.useFakeTimers();

    const { container } = render(<ZolvoLoader />);
    const loader = screen.getByRole("status", { name: /Loading Zolvo/i });
    expect(loader).toBeInTheDocument();
    expect(screen.getByText("Everything your business runs on. One thread.")).toBeInTheDocument();
    expect(container.innerHTML).toContain("#1F9D66");
    expect(container.innerHTML).toContain("#3ECF8E");
    expect(container.innerHTML).toContain('stroke="#0A0A0A"');
    expect(loader).not.toHaveClass("is-exiting");

    act(() => {
      vi.advanceTimersByTime(2700);
    });
    expect(loader).toHaveClass("is-exiting");

    act(() => {
      vi.advanceTimersByTime(700);
    });
    expect(screen.queryByRole("status", { name: /Loading Zolvo/i })).not.toBeInTheDocument();
  });
});
