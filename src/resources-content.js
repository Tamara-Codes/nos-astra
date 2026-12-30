// Text of the Guides page and its guides. Each guide becomes its own page at /guides/<slug>/.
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
  intro: "Practical guides for businesses looking to understand, build and implement AI agent systems.",
  description: "Plain-language guides to AI agents for business owners, starting with where agents run: cloud, self-hosted or local."
};

export const cheatSheetUrl = "/ai-agent-hosting-cheat-sheet.pdf";

export const guides = [
  {
    slug: "cloud-self-hosted-local",
    art: "hosting",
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
    art: "vps",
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
  },
  {
    slug: "choosing-an-ai-agent-system",
    title: "Choosing the right AI agent system for your business",
    heading: "Choosing the right AI agent system for your business",
    art: "system",
    // Shown after the first three paragraphs.
    diagram: {
      after: 3,
      needs: "Your business needs",
      framework: "Agent framework",
      parts: [["AI model", "Cloud or local"], ["Hosting", "Cloud · VPS · PC"], ["Integrations", "Your tools"]],
      result: "Your AI agent system"
    },
    summary: "There is no single AI agent platform that is right for every business.",
    body: [
      { p: "There is no single AI agent platform that is right for every business." },
      { p: "The best solution depends on the tasks you want to automate, your existing tools, your budget, your security requirements and how much control you want over your infrastructure." },
      { p: "At Nos Astra, we start with your business needs, not with a particular technology." },
      { h: "Choosing the agent framework" },
      { p: "Open-source agent frameworks such as Hermes allow businesses to build and operate AI agents on infrastructure they control." },
      { p: "Managed agent platforms, low-code automation tools and custom-built agent systems are also viable alternatives." },
      { p: "Each approach offers a different balance of flexibility, ease of use, maintenance and cost." },
      { p: "We help you understand these differences and choose the right solution." },
      { h: "Choosing the AI model" },
      { p: "The agent and the AI model are separate components." },
      { p: "Depending on the system, your agents can use models from providers such as OpenAI, Anthropic, Google or DeepSeek, as well as locally hosted models." },
      { p: "Different tasks may benefit from different models. Routine administrative work, complex reasoning and document analysis do not necessarily require the same computational capabilities or budget." },
      { h: "Choosing where your agents run" },
      { p: "Your agent system can operate through a managed cloud platform, on a rented virtual private server or on your own hardware." },
      { p: "We help you evaluate these options based on:" },
      { list: ["Infrastructure and operating costs", "Data privacy and security", "Continuous availability", "Integration requirements", "Technical maintenance", "Control over automated workflows"] },
      { h: "Connecting your existing business tools" },
      { p: "An AI agent becomes useful when it can interact with the systems your business already relies on." },
      { p: "Depending on your requirements, this can include email, calendars, databases, CRM systems, spreadsheets, internal documents and external APIs." },
      { p: "The goal is not to introduce another isolated application, but to connect existing tools into coordinated workflows." },
      { h: "Designing the right level of autonomy" },
      { p: "Not every task should be fully automated." },
      { p: "Some workflows can run independently. Others should require human review or approval before an action is executed." },
      { p: "We help you establish these boundaries, define permissions and build workflows around your business rules." },
      { h: "Building for long-term flexibility" },
      { p: "AI technology is evolving rapidly. Your business should not become unnecessarily dependent on a single model, provider or framework." },
      { p: "Where practical, we design systems that allow components to be replaced or upgraded as your requirements change." },
      { p: "Through private guided implementations and live hands-on workshops, Nos Astra helps you build an AI agent system that fits your business — and that you understand, control and can continue to develop." }
    ]
  }
];
