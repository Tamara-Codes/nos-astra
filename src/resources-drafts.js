// Guides written but NOT published: nothing imports this file.
// To publish one, move it into `guides` in resources-content.js once Tamara has approved it,
// and add its address to public/sitemap.xml.
export const drafts = [
  {
    slug: "what-is-a-vps",
    title: "What is a VPS, and why would an AI agent need one?",
    summary: "A beginner's guide to the small server that keeps an agent awake.",
    body: [
      { p: "VPS stands for virtual private server. It is a computer you rent from a hosting company. It is one slice of a larger machine in a data centre, with its own operating system, storage and access details. You reach it over the internet." },
      { h: "Why an agent benefits from one" },
      { list: ["It stays on. A Monday morning report does not depend on your laptop being open.", "It can receive events, such as a new form or message, at any hour.", "It keeps the agent apart from your personal computer and files.", "The account can be in your name, so the system stays yours."] },
      { h: "What it does not do" },
      { p: "A small VPS runs the agent, not a large AI model. The agent usually calls a model online. Renting your own server also does not make the setup private or secure by itself." },
      { h: "What you take on" },
      { list: ["Installing updates.", "Limiting who can log in, preferably with keys instead of passwords.", "Protecting the passwords and API keys the agent uses.", "Making backups and checking that they can be restored.", "Noticing when something has stopped."] }
    ]
  },
  {
    slug: "models-vs-agents",
    title: "AI models and AI agents",
    summary: "The model is one part. The agent is the system around it.",
    body: [
      { p: "A model takes text or images in and produces an answer. On its own it does not watch your inbox, remember last week's task or update a spreadsheet." },
      { p: "An agent puts a model to work. It combines instructions, access to tools, memory of earlier steps and rules about when to start and when to stop and ask." },
      { h: "An example" },
      { p: "Ask a model to write a follow-up email and it writes one. An agent can notice that three days have passed without a reply, look up what was sent, draft the follow-up and either wait for your approval or send it, depending on the rules you set." },
      { h: "Why the difference matters" },
      { p: "You can often change the model and keep the workflow, although prompts and results need testing again. The lasting work is in the instructions, the connections and the limits." }
    ]
  },
  {
    slug: "why-hermes",
    title: "Why I'm building with Hermes",
    summary: "A technology choice, and why it is not the whole point.",
    body: [
      { p: "Hermes Agent is an open-source agent from Nous Research. My plan is to run it on a VPS with DeepSeek through its API. Requests to the model will still leave my server. These are my reasons for choosing Hermes." },
      { list: ["It is not tied to one model company. It works with many providers, and with compatible models you host yourself.", "It can run on a small server as well as a laptop.", "It has scheduled tasks built in.", "You can talk to it through apps such as Telegram, Slack or WhatsApp.", "It asks before running commands it considers risky."] },
      { h: "What it does not decide for you" },
      { p: "Command checks are not the same as business approval. Whether an email may be sent, or a record changed, has to be designed into each workflow, together with what the agent can access." },
      { h: "Tools will change" },
      { p: "Agent software moves quickly. What matters is a system that fits the work, that you understand and that you can change. If another framework suits a case better, that is the one to use." },
      { link: ["Hermes Agent on GitHub", "https://github.com/NousResearch/hermes-agent"] }
    ]
  },
  {
    slug: "scheduled-vs-event-driven",
    title: "Scheduled or event-driven automation",
    summary: "How agents know when to act.",
    body: [
      { p: "An agent needs a reason to start. The two most common are the clock and something happening." },
      { h: "Scheduled" },
      { p: "The work runs at set times: a lead search every morning, a stock check each evening, a report on Monday. It is simple and predictable. It can also run when there is nothing to do, and news waits until the next run." },
      { h: "Event-driven" },
      { p: "Something starts the work: an email arrives, an order is placed, a file appears. The response is quick. It needs a dependable connection to the source, and a plan for bursts, repeats and missed events." },
      { h: "Often both" },
      { p: "Lead research might start on a schedule, while a reply from a contact is an event that stops the planned follow-up. Start with the simpler option that does the job." }
    ]
  },
  {
    slug: "agent-autonomy",
    title: "How much autonomy should you give an AI agent?",
    summary: "Permissions, security and human approval.",
    body: [
      { p: "Give an agent the least it needs for the task, and widen that only after you have watched it work." },
      { h: "A practical way to sort actions" },
      { list: ["On its own: reading, collecting, sorting and drafting.", "After your approval: messages to people outside your business, changes to important records, anything hard to undo.", "Not at all: moving money, deleting data, decisions about people such as who gets hired."] },
      { h: "Basic protections" },
      { list: ["Separate accounts or keys for the agent, with limited rights.", "Read-only access where that is enough.", "A record of what it did.", "A quick way to stop it.", "Care with incoming text: an email or web page can contain instructions meant to mislead the agent."] },
      { p: "Agents make mistakes. Approval steps reduce the damage, but only if the person approving really reads what is in front of them. Some uses, including several in recruitment, also carry legal duties." }
    ]
  },
  {
    slug: "running-costs",
    title: "What does running your own AI agent cost?",
    summary: "The parts of the bill, and how to keep them in view.",
    body: [
      { p: "The total depends on how often the agent runs and how much it reads each time, so one typical figure would mislead. These are the parts to count." },
      { list: ["The server, usually a fixed monthly fee.", "Model usage, often charged by the amount of text read and written, or through a subscription.", "Paid tools and data sources the agent calls.", "Setup time, and the time to maintain and check it."] },
      { h: "Keeping it under control" },
      { list: ["Set a spending limit with the model provider where one is offered.", "Run tasks only as often as they are useful.", "Use a smaller model for simple steps and test that the results hold up.", "Test on one workflow and read the real bill before adding more."] }
    ]
  }
];
