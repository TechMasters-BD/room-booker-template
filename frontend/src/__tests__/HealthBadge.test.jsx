import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import HealthBadge from "../components/HealthBadge.jsx";

describe("HealthBadge", () => {
  it("shows connected when the API answers", async () => {
    render(<HealthBadge api={{ health: async () => ({ status: "ok" }) }} />);
    expect(await screen.findByText("API connected")).toBeInTheDocument();
  });

  it("shows not reachable when the API fails", async () => {
    render(<HealthBadge api={{ health: async () => { throw new Error("down"); } }} />);
    expect(await screen.findByText("API not reachable")).toBeInTheDocument();
  });
});
