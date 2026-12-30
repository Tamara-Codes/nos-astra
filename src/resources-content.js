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
  },
  {
    slug: "what-is-a-vps",
    title: "What is a VPS and why would your AI agent need one?",
    heading: "What is a VPS and why would your AI agent need one?",
    summary: "A computer that stays switched on when you close your laptop, go on holiday or fall asleep.",
    body: [
      { p: "Imagine having a computer that stays switched on even when you close your laptop, go on holiday or fall asleep." },
      { p: "That’s essentially what a Virtual Private Server (VPS) gives you." },
      { p: "A VPS is a virtual computer running on a physical server in a data centre. You rent a portion of that server’s computing resources and manage your own operating system, applications and files." },
      { p: "You can connect to it remotely from anywhere with an internet connection." },
      { p: "Unlike your personal computer, which you might switch off at night, a VPS is designed to remain operational continuously." },
      { h: "Why use a VPS for AI agents?" },
      { p: "An AI agent running on your own computer can only perform unattended tasks while the computer is running and the necessary services are available." },
      { p: "Hosting your agent on a VPS allows you to configure it to:" },
      { list: ["Perform scheduled tasks without your intervention.", "React to incoming emails, webhooks and other events.", "Monitor business systems.", "Communicate with other agents.", "Execute workflows while you are away."] },
      { p: "Your personal computer becomes an interface to the system rather than the machine responsible for running it." },
      { h: "Do I need a powerful server?" },
      { p: "Not necessarily." },
      { p: "If your agent uses an external AI model through an API, the computationally intensive model inference takes place on the model provider’s infrastructure." },
      { p: "Your VPS primarily runs the agent software, integrations, scheduling and workflows." },
      { p: "Running a large language model on your own server, however, can require considerably more memory and computing power." },
      { h: "Does self-hosting mean my data stays on my server?" },
      { p: "Not automatically." },
      { p: "If your agent communicates with an external AI model or online service, the information it sends to those services leaves your server." },
      { p: "Self-hosting gives you greater control over your system, but it does not automatically guarantee complete data privacy." },
      { h: "What are the trade-offs?" },
      { p: "A VPS gives you more flexibility and control, but you also take on responsibility for security, updates, backups and maintenance." },
      { p: "There are ongoing hosting costs and, depending on your setup, AI model and third-party API usage fees." },
      { h: "Is a VPS right for your business?" },
      { p: "If you want an AI assistant that you interact with occasionally, a managed cloud service might be perfectly sufficient." },
      { p: "But if you want to build a system that continuously monitors information, reacts to events and executes custom business workflows, a self-hosted agent on a VPS is an option worth exploring." },
      { p: "At Nos Astra, we help you choose, configure and operate an AI agent system suited to your business — on infrastructure you control." }
    ]
  }
];
