import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import ProjectDialog from "./ProjectDialog";
import { LanguageProvider } from "../../context/LanguageContext";
import { caseStudyText, projects } from "../../constants";

const noways = projects.find((project) => project.caseStudy === "noways")!;

const renderDialog = (language: "en" | "fr" = "en") => {
  window.localStorage.setItem("language", language);
  const onIndexChange = vi.fn();
  render(
    <LanguageProvider>
      <ProjectDialog projects={[noways]} index={0} onIndexChange={onIndexChange} />
    </LanguageProvider>
  );
  return onIndexChange;
};

describe("ProjectDialog case study", () => {
  it("opens on the simulator and swaps the demo when a feature is picked", async () => {
    renderDialog();
    expect(
      await screen.findByRole("heading", { name: "Can traffic get from A to B?" })
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /Which business app is it/ }));
    expect(
      screen.getByRole("heading", { name: "Which business app does this belong to?" })
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { name: "Can traffic get from A to B?" })
    ).not.toBeInTheDocument();
  });

  it("shows the attack path and the failed pipeline once SSH is opened", async () => {
    renderDialog();
    fireEvent.click(
      await screen.findByRole("button", { name: "A shopper opens the site" })
    );
    expect(screen.getByText("Passes.")).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole("checkbox", { name: "Allow SSH to web server from anywhere" })
    );
    expect(screen.getByText("Fails.")).toBeInTheDocument();
  });

  it("shows the database firewall's rules and opens it from the map", async () => {
    const { firewall } = caseStudyText.en.reachability;
    renderDialog();
    fireEvent.click(
      await screen.findByRole("button", { name: "Database gets a public IP" })
    );
    expect(screen.getByText("Blocked at Orders database")).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole("button", {
        name: `${firewall.titles.database}: ${firewall.rules}`,
      })
    );
    const rules = await screen.findByRole("dialog", { name: firewall.titles.database });
    expect(within(rules).getByText(firewall.ingress)).toBeInTheDocument();
    expect(within(rules).getAllByRole("listitem")).toHaveLength(2);

    fireEvent.click(
      within(rules).getByRole("checkbox", {
        name: "Open database firewall to everyone",
      })
    );
    expect(within(rules).getAllByRole("listitem")).toHaveLength(3);
    expect(screen.getByText("Traffic gets through")).toBeInTheDocument();
  });

  it("shows a firewall on every machine, and hides them all on request", async () => {
    const { firewall } = caseStudyText.en.reachability;
    renderDialog();
    const walls = () =>
      screen.queryAllByRole("button", { name: new RegExp(`: ${firewall.rules}$`) });
    await waitFor(() => expect(walls()).toHaveLength(3));

    fireEvent.click(screen.getByRole("checkbox", { name: firewall.toggle }));
    expect(walls()).toHaveLength(0);
  });

  it("does not point at a hidden firewall", async () => {
    const { firewall } = caseStudyText.en.reachability;
    renderDialog();
    fireEvent.click(
      await screen.findByRole("button", { name: "Database gets a public IP" })
    );
    expect(screen.getByText(new RegExp(firewall.openOnMap))).toBeInTheDocument();

    fireEvent.click(screen.getByRole("checkbox", { name: firewall.toggle }));
    expect(screen.queryByText(new RegExp(firewall.openOnMap))).not.toBeInTheDocument();
    expect(screen.getByText(new RegExp(firewall.openBelowMap))).toBeInTheDocument();
  });

  it("offers no switch on the one firewall that cannot change", async () => {
    const { firewall } = caseStudyText.en.reachability;
    renderDialog();
    fireEvent.click(
      await screen.findByRole("button", {
        name: `${firewall.titles.analyticsJob}: ${firewall.rules}`,
      })
    );
    const panel = await screen.findByRole("dialog", {
      name: firewall.titles.analyticsJob,
    });
    expect(within(panel).queryByRole("checkbox")).not.toBeInTheDocument();
  });

  it("names the unknown party once it is declared", async () => {
    renderDialog();
    fireEvent.click(await screen.findByRole("button", { name: /What really talks/ }));
    fireEvent.click(screen.getByRole("checkbox", { name: /Declare Parcelway/ }));
    expect(
      screen.getByRole("button", { name: /Web server → Parcelway/ })
    ).toBeInTheDocument();
  });

  it("asks what the links are for only once there are links", async () => {
    const { policyQuestion } = caseStudyText.en.mapping;
    renderDialog();
    fireEvent.click(
      await screen.findByRole("button", { name: /Which business app is it/ })
    );
    expect(screen.queryByText(policyQuestion)).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Route" }));
    expect(screen.getByText(policyQuestion)).toBeInTheDocument();
  });

  it("keeps a rejected link rejected", async () => {
    renderDialog();
    fireEvent.click(
      await screen.findByRole("button", { name: /Which business app is it/ })
    );
    fireEvent.click(screen.getByRole("button", { name: "Route" }));
    fireEvent.click(screen.getByRole("button", { name: "Reject" }));
    fireEvent.click(screen.getByRole("button", { name: "Cost report" }));
    expect(screen.getByText("Rejected by you")).toBeInTheDocument();
  });

  it("replays the decision for another resource, ending on its answer", async () => {
    renderDialog();
    fireEvent.click(
      await screen.findByRole("button", { name: /Which business app is it/ })
    );
    fireEvent.click(screen.getByRole("button", { name: "Route" }));
    fireEvent.click(screen.getByRole("button", { name: "hr-files-bucket" }));
    expect(screen.getByRole("button", { name: "Read" })).toHaveAttribute(
      "aria-pressed",
      "true"
    );

    fireEvent.click(screen.getByRole("button", { name: "Decide" }));
    expect(await screen.findByText(/app: "Staff payroll"/)).toBeInTheDocument();
  });

  it("opens a resource waiting in the tray without replaying it", async () => {
    renderDialog();
    fireEvent.click(
      await screen.findByRole("button", { name: /Which business app is it/ })
    );
    fireEvent.click(screen.getByRole("button", { name: "Route" }));
    fireEvent.click(screen.getByRole("button", { name: "Review chk-cache-eu" }));
    expect(screen.getByRole("button", { name: "Approve" })).toBeInTheDocument();
  });

  it("shows only the cards of the demo being played", async () => {
    renderDialog();
    expect(
      await screen.findByRole("heading", { name: "Reachability simulator" })
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { name: "Traffic pipeline" })
    ).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /What really talks/ }));
    expect(
      screen.getByRole("heading", { name: "Traffic pipeline" })
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { name: "Reachability simulator" })
    ).not.toBeInTheDocument();
  });

  it("opens a demo from the overview and marks where it sits", async () => {
    renderDialog();
    const overview = await screen.findByRole("region", {
      name: "How it fits together",
    });
    const mappingBlock = within(overview).getByRole("button", {
      name: "AI matching with human review",
    });
    expect(mappingBlock).toHaveAttribute("aria-pressed", "false");

    fireEvent.click(mappingBlock);
    expect(mappingBlock).toHaveAttribute("aria-pressed", "true");
    expect(
      screen.getByRole("heading", { name: "Which business app does this belong to?" })
    ).toBeInTheDocument();
  });

  it("keeps the arrow keys from leaving a demo in use", async () => {
    const onIndexChange = renderDialog();
    const demoButton = await screen.findByRole("button", { name: /What really talks/ });
    fireEvent.keyDown(demoButton, { key: "ArrowRight" });
    expect(onIndexChange).not.toHaveBeenCalled();

    fireEvent.keyDown(screen.getByRole("button", { name: "Close project" }), {
      key: "ArrowRight",
    });
    expect(onIndexChange).toHaveBeenCalled();
  });

  it("closes itself before taking the visitor to the contact form", async () => {
    const onIndexChange = renderDialog();
    fireEvent.click(await screen.findByRole("link", { name: "Contact me" }));
    expect(onIndexChange).toHaveBeenCalledWith(null);
  });

  it("is translated", async () => {
    renderDialog("fr");
    await waitFor(() =>
      expect(
        screen.getByRole("heading", { name: "Le trafic peut-il aller de A à B ?" })
      ).toBeInTheDocument()
    );
  });

  it("links to no company page or repository", () => {
    expect(noways.liveUrl).toBeUndefined();
    expect(noways.githubUrl).toBeUndefined();
    expect(noways.readmeUrl).toBeUndefined();
  });
});
