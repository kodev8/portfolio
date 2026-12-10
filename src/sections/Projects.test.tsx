import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import Projects from "./Projects";
import { LanguageProvider } from "../context/LanguageContext";
import { MediaProvider } from "../context/MediaContext";
import { NavProvider } from "../context/NavContext";

const setHash = (hash: string) =>
  window.history.replaceState(null, "", window.location.pathname + hash);

const renderProjects = () =>
  render(
    <LanguageProvider>
      <MediaProvider>
        <NavProvider>
          <Projects />
        </NavProvider>
      </MediaProvider>
    </LanguageProvider>
  );

afterEach(() => setHash(""));

describe("case study link", () => {
  it("opens the case study on arrival", () => {
    setHash("#noways");
    renderProjects();
    expect(
      screen.getByRole("dialog", { name: "Noways: Cloud Digital Twin" })
    ).toBeInTheDocument();
  });

  it("leaves section links alone", () => {
    setHash("#about");
    renderProjects();
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(window.location.hash).toBe("#about");
  });

  it("opens when the link is followed from within the page", () => {
    renderProjects();
    fireEvent.click(screen.getByRole("button", { name: /^Personal/ }));
    setHash("#noways");
    act(() => {
      window.dispatchEvent(new HashChangeEvent("hashchange"));
    });
    expect(
      screen.getByRole("dialog", { name: "Noways: Cloud Digital Twin" })
    ).toBeInTheDocument();
  });

  it("puts the link in the address bar while open, and takes it out after", async () => {
    renderProjects();
    fireEvent.click(
      screen.getByRole("button", { name: "Open Noways: Cloud Digital Twin" })
    );
    expect(window.location.hash).toBe("#noways");

    fireEvent.click(screen.getByRole("button", { name: "Close project" }));
    await waitFor(() => expect(window.location.hash).toBe(""));
  });

  it("does not put other projects in the address bar", () => {
    renderProjects();
    fireEvent.click(screen.getByRole("button", { name: "Open Statroom" }));
    expect(window.location.hash).toBe("");
  });
});
