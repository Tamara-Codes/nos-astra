// Text of the Resources page and its guides. Each guide becomes its own page at /resources/<slug>/.
// Guides that are written but not published yet are in resources-drafts.js.
export const options = [
  { name: "Managed cloud", agent: "Provider's server", model: "Cloud provider", headline: "Easy setup and managed infrastructure.", detail: "Typically has usage limits and provider-defined automation options." },
  { name: "Self-hosted VPS", tag: "My experiment", agent: "Your rented server", model: "Cloud provider", headline: "Can run 24/7, with custom event-driven automation.", detail: "More control; server and possible model fees, security and upkeep." },
  { name: "Local agent + API", agent: "Your computer", model: "Cloud provider", headline: "Direct access to permitted PC files.", detail: "PC must stay on for unattended tasks; possible model fees." },
  { name: "Fully local", agent: "Your computer", model: "Your own hardware", headline: "No external model API fees for local inference.", detail: "Hardware, electricity and performance matter." }
];

export const hosting = {
  title: "Where do AI agents run?",
  intro: "Where the agent runs and where the model runs are separate choices.",
  head: ["Option", "Agent runs on", "Model runs on", "In short"],
  rows: options.map((o) => [o.name, o.agent, o.model, o.headline]),
  note: "Self-hosted does not mean fully local. With an online model, what the agent sends to it still leaves your server."
};

export const resourcesPage = {
  title: "Understand AI agents",
  intro: "Practical guides for business owners and curious professionals.",
  description: "Plain-language guides to AI agents for business owners, starting with where agents run: cloud, self-hosted or local."
};

export const cheatSheetUrl = "/ai-agent-hosting-cheat-sheet.pdf";

export const guides = [
  {
    slug: "cloud-self-hosted-local",
    title: "Cloud, self-hosted or local AI agents",
    heading: "4 common ways to run an AI agent",
    summary: "Where the agent runs and where the model runs are separate choices.",
    options,
    callout: { title: "Self-hosted does not mean fully local.", text: "My plan: Hermes on a VPS, with DeepSeek via API. Model requests still leave my server." },
    notes: ["All four can support autonomous tasks when configured.", "VPS agents can access PC files via sync or secure remote access.", "Models can also run on remote GPU servers. Online tools may send data externally."]
  }
];
