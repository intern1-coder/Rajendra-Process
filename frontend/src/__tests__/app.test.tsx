import { cleanup, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it } from "vitest";
import { AppRoutes } from "@/App";

afterEach(cleanup);

describe("Frontend routing", () => {
  it("renders the home page", () => {
    render(
      <MemoryRouter initialEntries={["/"]}>
        <AppRoutes />
      </MemoryRouter>,
    );
    expect(screen.getByText("Premium self-adhesive papers.")).toBeTruthy();
  });

  it("renders a known product category", () => {
    render(
      <MemoryRouter initialEntries={["/products/speciality-labels"]}>
        <AppRoutes />
      </MemoryRouter>,
    );
    expect(screen.getByRole("heading", { name: "Speciality Labels" })).toBeTruthy();
  });

  it("renders the 404 page for an unknown category", () => {
    render(
      <MemoryRouter initialEntries={["/products/nope"]}>
        <AppRoutes />
      </MemoryRouter>,
    );
    expect(screen.getByText("We couldn't find that page.")).toBeTruthy();
  });

  it("renders the contact form with POST method", () => {
    const { container } = render(
      <MemoryRouter initialEntries={["/contact"]}>
        <AppRoutes />
      </MemoryRouter>,
    );
    const form = container.querySelector("form[method='post']");
    expect(form).not.toBeNull();
  });
});
