// Homepage copy. Shared by the React page (src/main.jsx) and by the
// build, which renders the no-JavaScript fallback from it.
export const content = {
    nav: { offers: "Offers", examples: "Examples", how: "How it works", about: "About", faq: "FAQ", contact: "Contact", menu: "Menu", label: "Main navigation" },
    title: "Nos Astra: AI Agent Implementation for Small Businesses",
    description: "Set up your own AI agents with an AI engineer: private one-to-one implementation or live small-group workshops. You own the system and stay in control.",
    shareAlt: "Nos Astra: AI agent implementation for small businesses",
    tagline: "AI agent implementation",
    hero: {
      kicker: "Nos Astra — AI agent implementation",
      title: "Your business doesn't have to wait for you.",
      copy: "Set up your own AI agents that monitor, research, process information and execute workflows — even when you're away from your computer.",
      promise: "We build them together. You own them. You stay in control.",
      primary: "Explore private implementation",
      secondary: "Explore workshops"
    },
    difference: {
      title: "A chat assistant, or an agent system of your own?",
      intro: "Many assistants can now run tasks and scheduled routines too. The difference is how far you can shape, control and own the system.",
      columns: ["Hosted assistant", "Your own agent system"],
      rows: [
        ["Where it runs", "Inside the provider's product", "On infrastructure you control"],
        ["What it connects to", "The integrations the provider offers", "The tools you choose and configure"],
        ["Rules and approvals", "The settings the product gives you", "Limits and approval steps you define"]
      ]
    },
    useCases: {
      title: "What your agents could do.",
      note: "Examples of what can be built. Each one depends on your tools, data and rules.",
      pick: "Choose a workflow",
      items: [
        { audience: "Recruitment companies", title: "Recruitment support", steps: [
          ["An application arrives", "Checks that it is complete and asks the candidate for anything missing"],
          ["Same day", "Organises the details under each role requirement, without scoring or ranking"],
          ["Your decision", "You read it and decide who moves on", 1],
          ["After your yes", "Offers interview times, books the slot and sends reminders"],
          ["Before the interview", "Prepares your brief with the CV, the requirements and open questions"],
          ["Afterwards", "Drafts the follow-up to each candidate and chases your missing feedback"]
        ] },
        { audience: "Agencies, professional services", title: "Lead research", steps: [
          ["Every weekday morning", "Looks for companies showing a signal you care about, such as hiring"],
          ["Next", "Researches each one and finds the right person to contact"],
          ["Next", "Drafts a message based on what it found"],
          ["Your decision", "You approve, edit or skip each message", 1],
          ["Over the following days", "Sends it, follows up and stops as soon as someone replies"],
          ["On a reply", "Tells you and offers times for a call"]
        ] },
        { audience: "Any small business", title: "Invoice processing", steps: [
          ["An invoice arrives", "Reads the supplier, amounts, VAT and due date"],
          ["Next", "Matches it against the order and earlier invoices, and flags duplicates"],
          ["If something is off", "Drafts a question to the supplier"],
          ["Next", "Files it where your accountant expects it"],
          ["Before the due date", "Reminds you to pay. Payments stay with you"]
        ] },
        { audience: "Ecommerce", title: "Inventory monitoring", steps: [
          ["Stock changes", "Compares what is left with how fast it is selling"],
          ["Next", "Checks the supplier's lead time and works out when you would run out"],
          ["Next", "Drafts the order"],
          ["Your decision", "You approve or change the quantities", 1],
          ["After your yes", "Sends the order and chases the confirmation"],
          ["Until it arrives", "Watches the delivery date and warns you if it slips"]
        ] },
        { audience: "Agencies, ecommerce", title: "Campaign monitoring", steps: [
          ["Every morning", "Collects the figures from your ad and analytics accounts"],
          ["A cost or result shifts", "Looks for the cause: the ad, the audience, the landing page or the tracking"],
          ["Next", "Writes what it found and proposes a change"],
          ["Your decision", "You approve the change or leave things as they are", 1],
          ["After your yes", "Applies it and notes what was changed"],
          ["Three days later", "Reports back on what happened"]
        ] }
      ]
    },
    how: {
      title: "Three things decide what an agent does.",
      items: [
        ["Schedules", "Routines run at set times, such as a Monday report or a daily stock check."],
        ["Events", "A new email, order, form or file can start a workflow."],
        ["Approval", "You decide which actions run on their own and which wait for your yes."]
      ],
      note: "Agents can make mistakes. We start with narrow tasks, limited access and approval steps, and widen them when you are comfortable."
    },
    process: {
      title: "What working together looks like.",
      items: [
        ["Discovery call", "We look at how you work and choose where an agent makes sense."],
        ["Set up", "We set up your infrastructure and accounts and connect your tools."],
        ["Build and test", "We build the workflows together and test them with approval steps on."],
        ["Handover", "You learn to operate and change the system. It stays yours."]
      ]
    },
    offers: {
      title: "Two ways to work with us.",
      items: [
        {
          id: "private", interest: "Private implementation", name: "Private AI agent implementation",
          format: "Personalised, one-to-one",
          summary: "We work together to build an AI agent system tailored to your business, on infrastructure you control.",
          points: ["Personalised setup", "Business tool integrations", "Automated workflows", "Training and handover"],
          note: "Software, hosting and AI usage fees are paid by you to the providers.",
          button: "Request a discovery call"
        },
        {
          id: "workshops", interest: "Workshop", name: "Live AI agent workshops",
          format: "Small groups, hands-on",
          summary: "Learn to build and operate your own AI agents in a live, guided environment.",
          points: ["Practical exercises", "Real business examples", "Personal guidance", "Build alongside others"],
          button: "Join the workshop waitlist"
        }
      ]
    },
    about: {
      title: "Meet Tamara.",
      copy: "Tamara Martinović is the founder of Nos Astra, an AI engineer and software developer with a PhD and a research background. She sets up always-on agents, such as Hermes, connected to your email, calendar and chat.",
      difference: "You get an AI engineer who builds with you and teaches as you go, so the system is one you own, understand and can operate.",
      cv: "CV",
      portraitAlt: "Portrait of Tamara Martinović"
    },
    faq: {
      title: "Questions to ask before you start.",
      items: [
        ["What does it cost?", "We don't publish prices yet. Tell us what you need and we will quote before any work starts. Software, hosting and AI usage fees are separate and paid by you to the providers."],
        ["Is it secure?", "The agent gets access only to what you connect. We start with limited permissions and approval steps. Information it processes may be sent to the AI providers you choose, so we go through that before connecting anything sensitive. No system is risk-free."],
        ["Who owns the system?", "You do. The infrastructure and accounts are yours."],
        ["Do I need to be technical?", "You don't need to be a developer. You should be comfortable with everyday software and creating online accounts. We decide together where the agent will run."],
        ["Can the agent make mistakes?", "Yes. That is why we start with narrow tasks and keep a person approving anything that matters."]
      ]
    },
    contact: {
      kicker: "Contact",
      title: "Which work should stop waiting for you?",
      copy: "Describe one task that repeats and the tools it involves.",
      workshopCopy: "Leave your name and email and we will tell you when dates are set.",
      name: "Your name", email: "Email address", company: "Company", optional: "optional",
      interest: "I'm interested in",
      interests: [["Private implementation", "Private implementation"], ["Workshop", "Workshop waitlist"]],
      message: "Which task do you want automated?", placeholder: "The task, how often it happens and the tools you use.",
      send: { "Private implementation": "Request a discovery call", "Workshop": "Join the workshop waitlist" }, orEmail: "Or email "
    },
    privacy: "Privacy Policy"
};

export const contactEmail = "hello@nosastra.co";

const escape = value => value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll('"', "&quot;");

// A plain copy of the homepage for visitors and link readers without JavaScript.
export function homeFallback() {
  const t = content;
  const section = (title, body) => `<section class="block"><div class="shell"><div class="section-intro"><h2>${escape(title)}</h2></div>${body}</div></section>`;
  const pairs = items => items.map(([title, copy]) => `<h3>${escape(title)}</h3><p>${escape(copy)}</p>`).join("");
  return `<noscript><main>
    <section class="fallback-hero"><div class="shell"><p class="kicker">${escape(t.hero.kicker)}</p><h1>${escape(t.hero.title)}</h1><p class="hero-copy">${escape(t.hero.copy)}</p><p>${escape(t.hero.promise)}</p></div></section>
    ${section(t.offers.title, t.offers.items.map(o => `<h3>${escape(o.name)}</h3><p>${escape(o.summary)}</p><ul>${o.points.map(p => `<li>${escape(p)}</li>`).join("")}</ul>${o.note ? `<p>${escape(o.note)}</p>` : ""}`).join(""))}
    ${section(t.useCases.title, `<p>${escape(t.useCases.note)}</p>${t.useCases.items.map(({ title, steps }) => `<h3>${escape(title)}</h3><ol>${steps.map(([when, what]) => `<li>${escape(when)}: ${escape(what)}.</li>`).join("")}</ol>`).join("")}`)}
    ${section(t.difference.title, `<p>${escape(t.difference.intro)}</p>${t.difference.rows.map(([label, hosted, own]) => `<p><strong>${escape(label)}:</strong> ${t.difference.columns[0]}: ${escape(hosted)}. ${t.difference.columns[1]}: ${escape(own)}.</p>`).join("")}`)}
    ${section(t.how.title, `${pairs(t.how.items)}<p>${escape(t.how.note)}</p>`)}
    ${section(t.process.title, pairs(t.process.items))}
    ${section(t.about.title, `<p>${escape(t.about.copy)}</p><p>${escape(t.about.difference)}</p>`)}
    ${section(t.faq.title, pairs(t.faq.items))}
    ${section(t.contact.title, `<p>${escape(t.contact.copy)}</p><p><a href="mailto:${contactEmail}">${contactEmail}</a></p>`)}
  </main></noscript>`;
}
